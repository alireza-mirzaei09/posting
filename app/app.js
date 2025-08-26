const user = {
    email:"alirezafront@gmail.com",
    password:"8987978978678"
}
const response = await fetch("https://reqres.in/api/login", {
    method: "POST",
    body: JSON.stringify(user),
    headers: {
        "Content-Type": "application/json",
    }
});

const data = await response.json();

console.log(data);