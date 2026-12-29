const form = document.getElementById('form') as HTMLFormElement;
// const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement;
import { Loader } from "./loader"
import { SendErrorAndSuccess } from "./sendErrorAndSuccess"

interface Data {
  name: boolean
  lastname: boolean
  email: boolean
  message: boolean
}

export const sendEmail = (data: Data) => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const { name, lastname, email, message } = data
    if ( !name || !lastname || !email || !message ) {
      SendErrorAndSuccess.create('error')
      return;
    }

    const formData = new FormData(form);
    formData.append("access_key", "2b300171-e2e1-4c8c-b5af-df6385d41d50");

    try {
      Loader.create('on')

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (response.ok) {
        // alert("Success! Your message has been sent.");

        console.log('Enviado correctamte')
        console.log(data.message)
        Loader.create('off')
        SendErrorAndSuccess.create('success')
        form.reset();
      } else {
        // alert("Error: " + data.message);
        console.log(data.message)
        Loader.create('off')
        SendErrorAndSuccess.create('error')
      }

    } catch (error) {
      Loader.create('off')
      SendErrorAndSuccess.create('error')
      // alert("Something went wrong. Please try again.");
    } finally {
      // submitBtn.textContent = originalText;
      // submitBtn.disabled = false;
    }
  })
}



