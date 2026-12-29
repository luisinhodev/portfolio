import { Scroll } from "./animations"
import { BurggerButton, DarkLightButton, Logo } from "./header"
import { Buttons } from "./animations/buttons"
import { Card, Popup } from "./projects"
import { Form } from "./contact"
import { ScrollOut } from "./lib/scroll.out"

export class Scripts {
  static run() {
    const $ = (element: string) => document.querySelector(element)
    const $$ = (element: string) => document.querySelectorAll(element)

    //-Buttons
    // new Counter(document.querySelector<HTMLButtonElement>('#counter')!)

    //- Animations
    const links = $$(".nav__link") as NodeListOf<HTMLLinkElement>
    const logo = $$(".logo") as NodeListOf<HTMLLinkElement>

    // header
    // new Header(
    //   links
    // )
    new ScrollOut([
      ".about__title",
      ".image",
      "#about-introduce",
      "#about-skills",
      "#about-search",
      "#btn-about-contact",
      ".langs__title",
      ".langs__left",
      ".langs__right",
      ".projects__title",
      ".card-0",
      ".card-1",
      ".card-2",
      ".card-3",
      ".card-4",
      ".card-5",
    ])

    // scroll
    Scroll.on(
      links,
      logo,
      <HTMLDivElement>$("#menu"),
      <HTMLDivElement>$("#burgger"),
    )

    //buttons
    Buttons.go(
      <HTMLButtonElement>$("#btn-header-about"),
      <HTMLButtonElement>$("#btn-header-project"),
      <HTMLButtonElement>$("#btn-about-contact"),
    )

    //- Header
    BurggerButton.onClick(
      <HTMLDivElement>$("#burgger"),
      <HTMLDivElement>$("#menu"),
    )

    //- Project
    const btnCard = $$(".btn-card") as NodeListOf<HTMLButtonElement>
    new Popup(
      <HTMLButtonElement>$("#btn-slider-left"),
      <HTMLButtonElement>$("#btn-slider-right"),
      // <HTMLDivElement>$('#slide'),
      btnCard,
      <HTMLDialogElement>$("#dialog"),
      <HTMLButtonElement>$("#btn-dialog-close"),

      <HTMLButtonElement>$("#btn-dialog-plus"),
      <HTMLHeadElement>$("#header-dialog"),
      <HTMLElement>$("#slider"),
      <HTMLDivElement>$("#container-details"),
      // <HTMLDivElement>$('#header-details'),
    )

    //- contact
    const inputs = $$(".form__input") as NodeListOf<HTMLInputElement>
    new Form(inputs)

    //- Theme
    new DarkLightButton(<HTMLButtonElement>$("#dark-light"))
    Card.bgFooter()
    Logo.darkLight()
  }
}
