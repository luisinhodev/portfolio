export class ValidateInput {
  static test = (exp: Function, input: HTMLInputElement, nameinput: string) => {
    if (!exp(input.value)) {
      document.querySelector(`#input-${ nameinput }`)?.classList.add('form__input--error')
      document.querySelector(`#span-${ nameinput }`)?.classList.add('form__span--error')
      document.querySelector(`#error-${ nameinput }`)?.classList.add('form__error--active')

      return false
    } else {
      document.querySelector(`#input-${ nameinput }`)?.classList.remove('form__input--error')
      document.querySelector(`#span-${ nameinput }`)?.classList.remove('form__span--error')
      document.querySelector(`#error-${ nameinput }`)?.classList.remove('form__error--active')

      return true
    }
  }
}
