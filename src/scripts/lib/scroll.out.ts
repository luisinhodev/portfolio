export class ScrollOut {
  constructor(
    private readonly classElements: string[]
  ) {
    this.setAttr()
  }

  private setAttr = () => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach( entry => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-scroll', 'xd')
        }
      } )
    }, {
      root: null,
      rootMargin: '0px 0px 0px 0px',
      threshold: 0.6
    })
    this.classElements.forEach(cls => {
      const element = document.querySelector(`${ cls }`)
      // console.log(element)
      observer.observe(element!)
    })

  }
}
