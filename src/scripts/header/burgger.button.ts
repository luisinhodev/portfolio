export class BurggerButton {
  static onClick = (button: HTMLDivElement, menu: HTMLDivElement) => {
    button.addEventListener('click', () => {
      menu.classList.toggle('menu-active')
      button.classList.toggle('burgger--active')
    })
  }
}
