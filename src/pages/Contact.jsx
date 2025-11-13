import React, { useState } from 'react'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('ส่งข้อความ:', form)
    // TODO: เชื่อมกับ API หรือส่งข้อมูลไปยัง backend ตามต้องการ
    setForm({ name: '', email: '', message: '' })
  }

  const styles = {
    container: {
      maxWidth: 720,
      margin: '24px auto',
      padding: 20,
      fontFamily: 'Segoe UI, Roboto, system-ui, sans-serif',
      color: '#222',
      background: '#fafafa',
      borderRadius: 8,
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
    },
    header: { marginBottom: 6, color: '#1f6feb' },
    intro: { marginBottom: 18, color: '#444' },
    form: { display: 'grid', gap: 12, marginBottom: 18 },
    formGroup: { display: 'flex', flexDirection: 'column' },
    label: { fontSize: 14, marginBottom: 6 },
    input: {
      padding: '8px 10px',
      borderRadius: 6,
      border: '1px solid #d0d7de',
      fontSize: 14
    },
    textarea: {
      padding: 10,
      borderRadius: 6,
      border: '1px solid #d0d7de',
      minHeight: 100,
      fontSize: 14,
      resize: 'vertical'
    },
    button: {
      width: 140,
      padding: '8px 12px',
      borderRadius: 6,
      border: 'none',
      background: '#0f62fe',
      color: '#fff',
      fontWeight: 600,
      cursor: 'pointer'
    },
    infoBox: {
      marginTop: 12,
      padding: 12,
      background: '#fff',
      borderRadius: 6,
      border: '1px solid #e6edf8'
    },
    small: { color: '#6b6f76', fontSize: 13 }
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>ติดต่อเรา</h1>
      <p style={styles.intro}>หากต้องการติดต่อทีมงาน โปรดกรอกฟอร์มด้านล่างหรืออีเมลถึงทีมงานโดยตรง</p>

      <form onSubmit={handleSubmit} style={styles.form} noValidate>
        <div style={styles.formGroup}>
          <label style={styles.label}>ชื่อ</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
            placeholder="ชื่อของคุณ"
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>อีเมล</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
            placeholder="you@example.com"
            type="email"
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>ข้อความ</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            style={styles.textarea}
            placeholder="พิมพ์ข้อความของคุณที่นี่..."
            required
          />
        </div>

        <div>
          <button type="submit" style={styles.button}>ส่งข้อความ</button>
        </div>
      </form>

      <section style={styles.infoBox}>
        <h2 style={{ marginTop: 0 }}>ข้อมูลติดต่ออื่น ๆ</h2>
        <p style={styles.small}>อีเมล: support@example.com</p>
        <p style={styles.small}>โทร: 012-345-6789</p>
      </section>
    </div>
  )
}

export default Contact