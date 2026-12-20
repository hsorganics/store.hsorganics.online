// Sends a form to Web3Forms. Used by both the enquiry form and the order popup.
// fields: plain object of name -> value.  Returns { ok, message }.

async function sendToWeb3Forms(fields) {
  const formData = new FormData();
  Object.entries(fields).forEach(([key, value]) => formData.append(key, value));
  formData.append("access_key", SITE.accessKey);

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });
    const data = await response.json();
    return { ok: response.ok, message: data.message || "" };
  } catch (error) {
    return { ok: false, message: "Something went wrong. Please check your connection and try again." };
  }
}
