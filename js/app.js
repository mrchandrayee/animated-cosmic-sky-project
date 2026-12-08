const subscribeButton = document.querySelector("#subscribe");
subscribeButton.addEventListener("click", () => {
  const subscribed = subscribeButton.dataset.subscribed === "true";
  subscribeButton.dataset.subscribed = String(!subscribed);
  subscribeButton.innerHTML = subscribed
    ? "<b>▶</b> SUBSCRIBE"
    : "<b>✓</b> SUBSCRIBED";
  subscribeButton.setAttribute("aria-pressed", String(!subscribed));
});
