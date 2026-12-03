const source = new URLSearchParams(window.location.search).get("source");
if (source) {
  const link = document.querySelector("[data-offer]");
  const offer = new URL(link.href);
  offer.searchParams.set("source", source);
  link.href = offer.href;
}
