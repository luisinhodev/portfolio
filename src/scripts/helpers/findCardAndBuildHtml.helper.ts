import { details } from "../../data/projects-details"
import { template } from "../utils/template"

export const findCardAndBuildHtml = (numCard: number) => {
  const detail = details[numCard]

  const htmlDetails = template.htmlDialog(detail)
  // console.log(htmlDetails)
  const htmlSlides = template.htmlSlides(detail)


  return {
    htmlDetails,
    htmlSlides,
    footNum: detail.images.length
  }
}
