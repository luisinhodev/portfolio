interface Options {
  title: string
  desc: string
  github: string
  dominio: string
  teg: string
  icons: string[]
  images: string[]
}

export const template = {
  htmlDialog: ({
    title,
    desc,
    github,
    dominio,
    teg,
    icons,
  }: Options) => /*html*/ `
    <div class="details" id="header-details">
      <div class="details__left">
        <div class="details__title">
          <span>Title</span>
          ${title}
        </div>
        <div class="details__desc">
          <span>Descripcion</span>
          ${desc}
        </div>
        <div class="details__github">
          <span>Github</span>
          ${github}
        </div>
        <div class="details__dominio">
          <span>Dominio</span>
          ${dominio}
        </div>
      </div>

      <div class="details__right">
        <div class="details__teg">
          <span>Tegnologias</span>
          ${teg}
        </div>
        <div class="details__box-leng">
          ${icons
            .map(
              (icon) =>
                `
                <div class="details__img">
                  <svg width="40" height="40">
                    <use href="${icon}"></use>
                  </svg>
                </div>
                `,
            )
            .join("")}
        </div>
      </div>
    </div>
  `,
  htmlSlides: ({ images, title }: Options) => /*html*/ `
    <section class="p-slider__slide" id="slide">
      ${images
        .map(
          (image, index) => /*html*/ `
          <div class="p-slider__slides" data-num="${index + 1}">
            <img src="${image}" alt="image ${title} ${index + 1}" loading="lazy">
          </div>
        `,
        )
        .join("")}
    </section>
  `,
}
