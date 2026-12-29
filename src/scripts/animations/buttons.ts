import { ScrollByHelper } from "../helpers"

export class Buttons {
  static go = (
    btnHeaderAbout: HTMLButtonElement,
    btnHeaderProject: HTMLButtonElement,
    btnAboutContact: HTMLButtonElement
  ) => {
    const buttonsPortfolio = [btnHeaderAbout,btnHeaderProject, btnAboutContact]

    buttonsPortfolio.map(button => {
      button.addEventListener('click', () => {
        const dataGo = button.getAttribute('data-go')
        const section = document.querySelector(`#${ dataGo }`) as HTMLElement

        const sed = section.getBoundingClientRect()
        ScrollByHelper.go(sed)
      })
    })
  }
}
