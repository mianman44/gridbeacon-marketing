#!/usr/bin/env bash
set -euo pipefail
commit="$1"
[[ "$commit" =~ ^[0-9a-f]{40}$ ]]
release="stitch-${commit:0:12}"
app=/opt/gridbeacon-marketing
staging="/opt/gridbeacon-marketing-${release}"
archive="/tmp/gridbeacon-marketing-${commit}.tar.gz"
image="gridbeacon-marketing:${release}"
backup="gridbeacon-marketing-rollback-${commit:0:12}"
candidate="gridbeacon-marketing-candidate-${commit:0:12}"
[[ -s "$archive" && ! -e "$staging" ]]
mkdir "$staging"
tar -xzf "$archive" -C "$staging"
[[ -f "$staging/Dockerfile" && -f "$staging/public/branding/gridbeacon-transparent.webp" ]]
previous=$(docker inspect gridbeacon-marketing --format '{{.Config.Image}}')
printf 'Previous image: %s\nNew commit: %s\n' "$previous" "$commit"
set -a
. /opt/gmb-tracker/.env
set +a
# Analytics must be decided, not defaulted: "true" on production,
# "false" anywhere else. Unset would quietly ship a site with no GA4.
if [[ "${ANALYTICS_ENABLED:-}" != "true" && "${ANALYTICS_ENABLED:-}" != "false" ]]; then
  echo "ANALYTICS_ENABLED must be true or false in /opt/gmb-tracker/.env" >&2
  exit 1
fi
echo "Analytics enabled: ${ANALYTICS_ENABLED}"
docker build --build-arg "NEXT_PUBLIC_ANALYTICS_ENABLED=${ANALYTICS_ENABLED}" --build-arg "NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}" --build-arg "NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=${PADDLE_CLIENT_TOKEN}" --build-arg "NEXT_PUBLIC_PADDLE_ENVIRONMENT=${PADDLE_ENVIRONMENT}" --build-arg "NEXT_PUBLIC_REDDIT_PIXEL_ID=${REDDIT_PIXEL_ID:-}" --build-arg "NEXT_PUBLIC_GOOGLE_ADS_ID=${GOOGLE_ADS_ID:-}" --build-arg "NEXT_PUBLIC_GOOGLE_ADS_SIGNUP_LABEL=${GOOGLE_ADS_SIGNUP_LABEL:-}" --build-arg "NEXT_PUBLIC_TURNSTILE_SITE_KEY=${TURNSTILE_SITE_KEY:-}" --build-arg "NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=${NEXT_PUBLIC_GOOGLE_MAPS_API_KEY:-}" --build-arg "NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID=${NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID:-}" --build-arg "NEXT_PUBLIC_SEO_SERVICES_ENABLED=${SEO_SERVICES_PUBLIC_ENABLED:-false}" --build-arg "NEXT_PUBLIC_SEO_SERVICE_FREE_CHECK_PROMOTION=${SEO_SERVICE_FREE_CHECK_PROMOTION:-false}" -t "$image" "$staging"
docker run -d --name "$candidate" -e "SEO_SERVICE_API_URL=${SEO_SERVICE_API_URL:-}" -p 127.0.0.1:3014:3000 "$image"
cleanup_candidate() { docker rm -f "$candidate" >/dev/null 2>&1 || true; }
trap cleanup_candidate EXIT
ready=false
for attempt in $(seq 1 40); do
  if curl -fsS http://127.0.0.1:3014/ >/dev/null; then ready=true; break; fi
  sleep 2
done
[[ "$ready" == true ]]
for path in / /blog /blog/how-to-check-google-maps-ranking /blog/how-to-read-google-maps-ranking-heatmap /blog/why-google-maps-rankings-dropped /blog/geo-grid-size-and-radius /blog/share-of-local-voice /sitemap.xml /llms.txt /features /how-it-works /pricing /gmb-rank-tracker /how-gridbeacon-checks-rankings /about /contact /security /privacy /terms /refund-policy /cancellation-policy /google-ads /reddit /google-maps-rank-tracker /google-maps-rank-checker /local-falcon-alternative /brightlocal-alternative /whitespark-alternative /local-viking-alternative /best-local-rank-trackers /local-rank-tracker-for-agencies /local-seo-competitor-analysis /local-seo-report /service-area-business-rank-tracking /what-is-a-geo-grid /local-rank-tracking-by-industry /local-rank-tracking-for-plumbers /local-rank-tracking-for-hvac /local-rank-tracking-for-dentists /local-rank-tracking-for-lawyers /local-rank-tracking-for-roofers /local-rank-tracking-for-garage-door-companies /local-rank-tracking-for-electricians /local-rank-tracking-for-pest-control /local-rank-tracking-for-med-spas /local-rank-tracking-for-chiropractors /google-review-analysis /google-business-profile-monitoring /multi-location-rank-tracking /automated-google-maps-rank-tracking /promapranker-alternative /white-label-rank-tracker /rank-tracking-by-city-and-zip-code /google-review-link-generator /local-rank-tracker-pricing /local-falcon-vs-brightlocal-vs-local-viking /local-seo-report-template /downloads/local-seo-report-template.docx /services/citation-cleanup /ai-visibility-tracker /blog/ai-local-business-recommendations /marketing/white-label/sample-white-label-rank-report-20261225.pdf /branding/gridbeacon-transparent.webp /stitch-utilities.css /features-utilities.css /pricing-utilities.css /how-utilities.css; do
  curl -fsS "http://127.0.0.1:3014${path}" -o /dev/null
done
cleanup_candidate
trap - EXIT
docker stop gridbeacon-marketing >/dev/null
docker rename gridbeacon-marketing "$backup"
rollback() {
  docker rm -f gridbeacon-marketing >/dev/null 2>&1 || true
  docker rename "$backup" gridbeacon-marketing
  docker start gridbeacon-marketing >/dev/null
  echo 'Deployment failed; previous container restored.' >&2
}
trap rollback ERR
docker run -d --name gridbeacon-marketing --restart unless-stopped -e "SEO_SERVICE_API_URL=${SEO_SERVICE_API_URL:-}" -p 127.0.0.1:3013:3000 "$image"
ready=false
for attempt in $(seq 1 40); do
  if curl -fsS http://127.0.0.1:3013/ >/dev/null; then ready=true; break; fi
  sleep 2
done
[[ "$ready" == true ]]
for path in / /blog /blog/how-to-check-google-maps-ranking /blog/how-to-read-google-maps-ranking-heatmap /blog/why-google-maps-rankings-dropped /sitemap.xml /features /how-it-works /pricing /google-review-analysis /google-business-profile-monitoring /multi-location-rank-tracking /automated-google-maps-rank-tracking; do curl -fsS "http://127.0.0.1:3013${path}" -o /dev/null; done
if [[ -d "$app" ]]; then mv "$app" "${app}.before-${release}"; fi
mv "$staging" "$app"
printf '%s\n' "$commit" > "$app/DEPLOYED_COMMIT"
trap - ERR
printf 'DEPLOYED %s\nROLLBACK_CONTAINER %s\n' "$commit" "$backup"
