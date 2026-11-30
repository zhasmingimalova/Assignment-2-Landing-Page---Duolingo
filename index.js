emailjs.init({
    publicKey: "Of60JAmW9ZT1BVcd1",
  });
  
  const signupForm = document.querySelector("#email-form");
  
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
  
    if (!signupForm.reportValidity()) return;
  
    const templateParams = {
      name: document.querySelector("#name").value,
      email: document.querySelector("#email").value,
      subject: document.querySelector('[name="subject"]').value,
      message: document.querySelector("#message").value,
    };
  
    emailjs
      .send("service_vhfq6gn", "template_s1lc4n4", templateParams)
      .then(() => {
        signupForm.reset();
      })
      .catch((error) => {
        console.error("Email error:", error);
      });
  });
  