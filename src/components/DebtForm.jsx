import { useState } from 'react';

const empty = { name: '', balance: '', rate: '', minPayment: '' };

export default function DebtForm({ initial = empty, onSave, onCancel }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.balance || isNaN(form.balance) || +form.balance <= 0) e.balance = 'Enter a positive amount';
    if (!form.rate || isNaN(form.rate) || +form.rate < 0) e.rate = 'Enter a valid rate';
    if (!form.minPayment || isNaN(form.minPayment) || +form.minPayment <= 0) e.minPayment = 'Enter a positive amount';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    onSave({ name: form.name.trim(), balance: +form.balance, rate: +form.rate, minPayment: +form.minPayment });
    setForm(empty);
    setErrors({});
  }

  function field(key, label, placeholder, type = 'text') {
    return (
      <div className="form-group">
        <label>{label}</label>
        <input
          type={type}
          placeholder={placeholder}
          value={form[key]}
          onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
          className={errors[key] ? 'error' : ''}
        />
        {errors[key] && <span className="error-msg">{errors[key]}</span>}
      </div>
    );
  }

  return (
    <form className="debt-form" onSubmit={handleSubmit}>
      {field('name', 'Debt Name', 'e.g. Visa Card')}
      {field('balance', 'Current Balance ($)', '5000', 'number')}
      {field('rate', 'Annual Interest Rate (%)', '18.9', 'number')}
      {field('minPayment', 'Minimum Payment ($/mo)', '150', 'number')}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">{initial.name ? 'Save Changes' : 'Add Debt'}</button>
        {onCancel && <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
