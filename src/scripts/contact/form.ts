import { validate } from "../utils/validate"
import { ValidateInput } from "./validateInput"
import { sendEmail } from './sendEmails'

export class Form {
  private validInput = {
    name: false,
    lastname: false,
    email: false,
    message: false
  }

  constructor(
    private readonly inputs: NodeListOf<HTMLInputElement>,
    // private readonly btnSend: HTMLButtonElement
  ) {
    this.sendForm()
  }

  private validateForm = (e: Event) => {
    const input = <HTMLInputElement>e.target

    switch (input.name) {
      case 'clientname':
        this.validInput.name = ValidateInput.test(validate.nameAndLastname, input, input.name)
        break;
      case 'lastname':
        this.validInput.lastname = ValidateInput.test(validate.nameAndLastname, input, input.name)
        break;
      case 'email':
        this.validInput.email = ValidateInput.test(validate.email, input, input.name)
        break;
      case 'message':
        this.validInput.message = ValidateInput.test(validate.message, input, input.name)
        break;
    }
  }

  private sendForm = () => {
    this.inputs.forEach(input => {
      input.addEventListener('keyup', this.validateForm)
      // input.addEventListener('blur', this.validateForm)
    })

    sendEmail(this.validInput)
  }
}
