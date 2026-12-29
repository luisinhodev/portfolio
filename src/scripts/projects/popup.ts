import { Counter, findCardAndBuildHtml } from "../helpers"

export class Popup {

  private max: number = 0

  constructor(
    private readonly btnLeft: HTMLButtonElement,
    private readonly btnRight: HTMLButtonElement,
    // private readonly slider: HTMLElement,
    private readonly btnsCard: NodeListOf<HTMLButtonElement>,
    private readonly dialog: HTMLDialogElement,
    private readonly btnDialogClose: HTMLButtonElement,

    private readonly btnDialogPlus: HTMLButtonElement,
    private readonly headerDialog: HTMLHeadElement,
    private readonly sliderDialog: HTMLElement,
    private readonly detailsDialogContainer: HTMLDivElement,
    // private readonly detailsDialog: HTMLDivElement,
  ) {
    this.showPopup()
    this.moveLeft()
    this.moveRight()
    this.showDetails()
  }

  private showPopup = () => {
    this.btnsCard.forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.dialog.showModal()

        const btnCliked = e.target as HTMLButtonElement
        const numCard = btnCliked.getAttribute('data-project') as string
        const template = findCardAndBuildHtml(+numCard)

        this.detailsDialogContainer.innerHTML = template.htmlDetails
        this.sliderDialog.innerHTML = template.htmlSlides

        this.max = template.footNum

        const foot = document.querySelector('#dialog-footer') as HTMLElement
        foot.children[1].textContent = ' / '+template.footNum

        setTimeout(() => {
          document.body.classList.add('overflow')
        }, 400);
      })
    })

    this.btnDialogClose.addEventListener('click', () => {
      this.dialog.close()
      document.querySelector('#header-details')!.classList.remove('details--active')
      document.querySelector('#slider-content')!.classList.remove('p-content-slider--active')
      this.headerDialog.classList.remove('p-header--active')
      this.btnDialogPlus.classList.remove('p-header__button-box-plus--active')
      this.detailsDialogContainer.classList.remove('container-details--active')
      document.body.classList.remove('overflow')
    })
  }

  private showDetails = () => {
    this.btnDialogPlus.addEventListener('click', () => {
      this.headerDialog.classList.toggle('p-header--active')
      this.btnDialogPlus.classList.toggle('p-header__button-box-plus--active')
      this.detailsDialogContainer.classList.toggle('container-details--active')
      document.querySelector('#slider-content')!.classList.toggle('p-content-slider--active')
      document.querySelector('#header-details')!.classList.toggle('details--active')
    })
  }

  private moveLeft = () => {
    this.btnLeft.addEventListener('click', () => {

      const slider = document.querySelector('#slide') as HTMLElement
      const lastSlide = slider.children[slider.children.length - 1] as HTMLDivElement
      const widthLastSlide = lastSlide.offsetWidth

      slider.prepend(lastSlide)
      slider.style.transition = 'none'
      slider.style.transform = `translateX(-${ widthLastSlide }px)`

      const footNum = document.querySelector('#dialog-num-footer') as HTMLSpanElement
      const num = footNum.textContent as string
      const count = Counter.decrement(+num, this.max)
      footNum.textContent = ''+count

      setTimeout(() => {
        slider.style.transition = 'transform .3s ease'
        slider.style.transform = 'translateX(0)'
      }, 30);
    })
  }

  private moveRight = () => {
    this.btnRight.addEventListener('click', () => {
      const slider = document.querySelector('#slide') as HTMLElement
      const firstSlide = slider.children[0] as HTMLDivElement
      const widthSlideOne = firstSlide.offsetWidth

      slider.style.transition = 'transform .3s ease'
      slider.style.transform = `translateX(-${ widthSlideOne }px)`

      const footNum = document.querySelector('#dialog-num-footer') as HTMLSpanElement
      const num = footNum.textContent as string
      const count = Counter.increment(+num, this.max)
      footNum.textContent = ''+count

      const transition = (): void => {
        slider.style.transition = 'none'
        slider.style.transform = `translateX(0)`
        slider.append(firstSlide)
        slider.removeEventListener('transitionend', transition)
      }

      slider.addEventListener('transitionend', transition)
    })
  }
}
