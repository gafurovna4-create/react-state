import { useState } from 'react'

function Form() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        const userInfo = {
            name,
            email
        }
        console.log(userInfo);
    }
    return (
        <>
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Ismingizni Kiriting</label> <br />
            <input onChange={(e) => setName(e.target.value)} type="text" id='name' value={name} placeholder='Ismingizni Kiriting'></input> <br />
            <label htmlFor='email'>Emailingizni Kiriting</label> <br />
            <input onChange={(e) => setEmail(e.target.value)} type="email" id='email' value={email} placeholder='Emailingizni Kiriting'></input> <br />
            <button type="submit">Yuborish</button>
        </form>
        </>
    )
}

export default Form