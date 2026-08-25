const responses = {
  cost: {
    title: "Offer a 30-day pause",
    copy: "Billing stops today. Preferences and saved work stay intact. The membership restarts only after a reminder three days before renewal.",
    kicker: "Relevant alternative",
    offer: "Pause for 30 days · $0",
    detail: "No charge today. Reminder before restart.",
    rule: "Never preselect the pause. Cancellation remains equally prominent."
  },
  unused: {
    title: "Offer a clean restart",
    copy: "Show the two unfinished actions most likely to create value, then let the customer choose a guided restart or continue to cancellation.",
    kicker: "Relevant alternative",
    offer: "Restart with a 10-minute setup",
    detail: "Keep the current plan. No new commitment.",
    rule: "Do not claim the user will get value. Show the concrete work required."
  },
  missing: {
    title: "Capture the missing job",
    copy: "Do not manufacture a save. Record the blocked workflow, give an honest status, and preserve a one-click path to cancel.",
    kicker: "Product response",
    offer: "Tell us what is missing",
    detail: "Optional feedback · no roadmap promises",
    rule: "A feature request is not consent to delay cancellation."
  },
  trust: {
    title: "Resolve or release",
    copy: "Explain data deletion and export in plain language. Offer help only as a parallel path—not a gate—and default back to a clean cancellation.",
    kicker: "Trust response",
    offer: "Review data controls",
    detail: "Export, deletion, and billing status in one place",
    rule: "Never answer a trust concern with a discount."
  }
};

const scenarios = {
  conservative: { retained: 2.4, completion: 91.1, contacts: -8, trust: 0.0, title: "Iterate before ramp", badge: "Value threshold missed", copy: "Trust guardrails pass, but the retained-value lift is below the pre-registered threshold. Keep the transparent flow; revise offer eligibility before increasing exposure." },
  base: { retained: 5.8, completion: 92.6, contacts: -22, trust: 0.1, title: "Ship to 25%", badge: "All gates pass", copy: "The base case clears the value threshold and every trust guardrail. Ramp gradually and review reason-level heterogeneity before 100%." },
  upside: { retained: 8.7, completion: 94.2, contacts: -29, trust: 0.2, title: "Ramp to 50%", badge: "All gates pass", copy: "The upside case shows material value with improving trust signals. Ramp to 50%, then hold for one full billing cycle before the next decision." },
  "trust-fail": { retained: 9.1, completion: 84.7, contacts: 18, trust: -0.4, title: "Stop the test", badge: "Trust guardrails fail", copy: "Retention rose, but cancellation completion, support contacts, and trust all moved in the wrong direction. This is not a product win." }
};

const reasonInputs = document.querySelectorAll('input[name="reason"]');
reasonInputs.forEach(input => input.addEventListener("change", () => renderResponse(input.value)));

function renderResponse(key) {
  const item = responses[key];
  document.getElementById("response-title").textContent = item.title;
  document.getElementById("response-copy").textContent = item.copy;
  document.getElementById("response-kicker").textContent = item.kicker;
  document.getElementById("response-offer").textContent = item.offer;
  document.getElementById("response-detail").textContent = item.detail;
  document.getElementById("response-rule").textContent = item.rule;
}

document.getElementById("continue-button").addEventListener("click", () => {
  document.querySelector(".response-panel").scrollIntoView({ behavior: "smooth", block: "center" });
});
document.getElementById("skip-button").addEventListener("click", () => {
  document.getElementById("decision").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll("[data-scenario]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-scenario]").forEach(peer => {
      peer.classList.remove("active");
      peer.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    renderScenario(button.dataset.scenario);
  });
});

function renderScenario(key) {
  const item = scenarios[key];
  const checks = {
    retained: item.retained >= 3,
    completion: item.completion >= 90,
    contacts: item.contacts <= 0,
    trust: item.trust >= -0.1
  };
  document.getElementById("recommendation-title").textContent = item.title;
  document.getElementById("recommendation-badge").textContent = item.badge;
  document.getElementById("recommendation-copy").textContent = item.copy;
  document.getElementById("recommendation").classList.toggle("fail", !Object.values(checks).every(Boolean));
  document.getElementById("metric-retained").textContent = `${item.retained >= 0 ? "+" : ""}${item.retained.toFixed(1)} pp`;
  document.getElementById("metric-completion").textContent = `${item.completion.toFixed(1)}%`;
  document.getElementById("metric-contacts").textContent = `${item.contacts > 0 ? "+" : "−"}${Math.abs(item.contacts)}%`;
  document.getElementById("metric-trust").textContent = `${item.trust >= 0 ? "+" : "−"}${Math.abs(item.trust).toFixed(1)}`;
  const widths = { retained: Math.min(100, item.retained * 10), completion: item.completion, contacts: Math.min(100, 50 + Math.abs(item.contacts)), trust: Math.min(100, 50 + item.trust * 100) };
  Object.keys(checks).forEach(metric => {
    const card = document.querySelector(`[data-metric="${metric}"]`);
    card.classList.toggle("fail", !checks[metric]);
    document.getElementById(`bar-${metric}`).style.width = `${Math.max(4, widths[metric])}%`;
  });
}

