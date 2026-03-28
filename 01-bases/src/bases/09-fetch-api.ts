const apiKey = "NtVI4yjDlXohjZQPKtXaghoKUFwQPAm4"

fetch(`https:/api.giphy.com/v1/gifs/random?api_key=${apiKey}`)
    .then((resp) => resp.json())
    .then((body) => console.log({body}))
    .catch(error => console.log(error))