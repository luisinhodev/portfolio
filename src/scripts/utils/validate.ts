export const validate = {

  email: (email: string) => {
    const emailRegex = /^(([^<>()\[\]\\.,:\s@"]+(\.[^<>()\[\]\\.,:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/

    if (emailRegex.test(email)) return true
    else return false
  },

  nameAndLastname: (name: string) => {
    //string having a length of 3 to 16 characters
    const usernameRegex = /^[A-Za-z\s]{3,16}$/
    if (usernameRegex.test(name)) return true
    else return false
  },

  message: (message: string) => {
    //string having a length of 3
    const usernameRegex = /^[A-Za-z0-9\s\*\:\;\.\(\)\[\]\{\}\_\º\~\,\-]{5,}$/
    if (usernameRegex.test(message)) return true
    else return false
  },
}
