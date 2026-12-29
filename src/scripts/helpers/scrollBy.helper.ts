export class ScrollByHelper {
  constructor() { }

  static go = (element: DOMRect) => {
    const heightHeader = document.querySelector('.header__container-menu') as HTMLDivElement
    const he = heightHeader.offsetHeight

    window.scrollBy({
      top: element.top - (he + 30),
      left: 0,
      behavior: 'smooth'
    })
  }
}
