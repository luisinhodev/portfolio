export class Counter {
  static increment = (num: number, max: number = 3) => {
    let x = num

    if (num < max) {
      return x += 1
    } else {
      return x = 1
    }
  }

  static decrement = (num: number, max: number = 3) => {
    let x = num

    if (num > 1) {
      return x -= 1
    } else {
      return x = max
    }
  }
}
