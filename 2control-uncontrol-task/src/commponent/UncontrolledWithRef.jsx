
import { useRef } from "react"

const UncontrolledWithRef = () => {

    const nameRef = useRef(null)
    const emailRef = useRef(null)
    const messageRef = useRef(null)

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            message: messageRef.current.value
        }
        console.log(formData)
    }


  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Enter Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          ref={nameRef}
        />
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          ref={emailRef}
        />
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          ref={messageRef}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default UncontrolledWithRef