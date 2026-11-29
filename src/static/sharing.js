function createActivitySharing(name, schedule) {
  const activityUrl = new URL(window.location.pathname, window.location.origin);
  activityUrl.searchParams.set("activity", name);
  const url = activityUrl.href;
  const text = `Join me at ${name} at Mergington High School! ${schedule}`;

  const sharing = document.createElement("div");
  sharing.className = "activity-sharing";
  sharing.setAttribute("role", "group");
  sharing.setAttribute("aria-label", `Share ${name}`);

  const label = document.createElement("span");
  label.textContent = "Share:";
  sharing.appendChild(label);

  const destinations = [
    ["WhatsApp", "https://wa.me/", { text: `${text} ${url}` }],
    ["Facebook", "https://www.facebook.com/sharer/sharer.php", { u: url }],
  ];

  destinations.forEach(([service, address, parameters]) => {
    const link = document.createElement("a");
    const destination = new URL(address);
    destination.search = new URLSearchParams(parameters).toString();
    link.href = destination.href;
    link.textContent = service;
    link.className = "share-link";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `Share ${name} on ${service} (opens a new tab)`);
    sharing.appendChild(link);
  });

  const status = document.createElement("span");
  status.className = "share-status";
  status.setAttribute("role", "status");

  if (typeof navigator.share === "function") {
    const shareButton = document.createElement("button");
    shareButton.type = "button";
    shareButton.textContent = "More…";
    shareButton.setAttribute("aria-label", `More sharing options for ${name}`);
    shareButton.addEventListener("click", async () => {
      try {
        await navigator.share({ title: name, text, url });
        status.textContent = "Activity shared.";
      } catch (error) {
        if (error.name !== "AbortError") {
          status.textContent = "Could not share. Try a sharing link or copy the link.";
        }
      }
    });
    sharing.appendChild(shareButton);
  }

  const copyButton = document.createElement("button");
  copyButton.type = "button";
  copyButton.textContent = "Copy link";
  copyButton.setAttribute("aria-label", `Copy link to ${name}`);

  const manualLink = document.createElement("input");
  manualLink.type = "text";
  manualLink.readOnly = true;
  manualLink.value = url;
  manualLink.className = "share-manual-link hidden";
  manualLink.setAttribute("aria-label", `Link to ${name}`);

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(url);
      manualLink.classList.add("hidden");
      status.textContent = "Link copied!";
    } catch (error) {
      manualLink.classList.remove("hidden");
      manualLink.focus();
      manualLink.select();
      status.textContent = "Copy the selected link to share this activity.";
    }
  });

  sharing.append(copyButton, manualLink, status);
  return sharing;
}
