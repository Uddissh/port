import React, { useState } from 'react'

export default function Contact(){
  const [form, setForm] = useState({name:'', email:'', message:''})
  const [status, setStatus] = useState(null)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const onSubmit = async (e) => {
    e.preventDefault()
    // Basic validation on client side
    if(!form.name || !/^[^@]+@[^@]+$/.test(form.email) || form.message.trim().length < 20){
      setStatus({ ok:false, msg:'Please fill in valid details (min 20 chars in message).'} )
      return
    }
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if(res.ok){
        setStatus({ ok:true, msg:'Message sent. I will get back to you soon.' })
        setForm({name:'',email:'',message:''})
      } else {
        setStatus({ ok:false, msg:'Failed to send message. Try again later.' })
      }
    } catch(err){
      setStatus({ ok:false, msg:'Network error. Please try again.' })
    }
  }

  return (
    <section id="contact" className="section" aria-label="Contact">
      <h2>Contact</h2>
      <form className="contact-form" onSubmit={onSubmit} aria-label="Contact form">
        <label>
          Name
          <input name="name" value={form.name} onChange={onChange} required />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={onChange} required />
        </label>
        <label>
          Message
          <textarea name="message" rows={5} value={form.message} onChange={onChange} required />
        </label>
        <button type="submit" className="btn">Send</button>
        {status && (
          <p className={status.ok ? 'success':'error'}>{status.msg}</p>
        )}
      </form>
      <div className="socials" aria-label="Social links">
        <a href="#">GitHub</a>
        <a href="#">LinkedIn</a>
      </div>
    </section>
  )
}
