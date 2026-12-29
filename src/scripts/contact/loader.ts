export class Loader {

  public static create = (msg: string) => {
    const button = document.querySelector('#button-submit') as HTMLButtonElement
    const childsButton = button.children

    if (msg === 'on') {
      button.disabled = true
      childsButton[0].classList.add('form__button-text--active')
      childsButton[1].classList.add('loader--active')
    }
    if (msg === 'off') {

      button.disabled = false
      childsButton[0].classList.remove('form__button-text--active')
      childsButton[1].classList.remove('loader--active')
    }
  }
}
