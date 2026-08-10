import { useMemo, useState } from 'react'

const QUICK_TIPS = [15, 18, 20, 25]

function formatMoney(n) {
  if (!Number.isFinite(n)) return '0.00'
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export default function App() {
  const [bill, setBill] = useState('')
  const [tipPercent, setTipPercent] = useState(18)
  const [customTip, setCustomTip] = useState('')
  const [people, setPeople] = useState(1)

  const billValue = parseFloat(bill) || 0
  const activeTip = customTip !== '' ? parseFloat(customTip) || 0 : tipPercent

  const { tipAmount, total, tipPerPerson, totalPerPerson } = useMemo(() => {
    const safePeople = Math.max(1, people)
    const tipAmt = billValue * (activeTip / 100)
    const totalAmt = billValue + tipAmt
    return {
      tipAmount: tipAmt,
      total: totalAmt,
      tipPerPerson: tipAmt / safePeople,
      totalPerPerson: totalAmt / safePeople,
    }
  }, [billValue, activeTip, people])

  function handleQuickTip(pct) {
    setTipPercent(pct)
    setCustomTip('')
  }

  function stepPeople(delta) {
    setPeople((p) => Math.max(1, Math.min(99, p + delta)))
  }

  return (
    <main className="page">
      <div className="card">
        <header className="card-header">
          <h1>Tip Calculator</h1>
          <p className="subtitle">Split the bill without the awkward math.</p>
        </header>

        <section className="field">
          <label htmlFor="bill">Bill amount</label>
          <div className="input-wrap">
            <span className="prefix">$</span>
            <input
              id="bill"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={bill}
              onChange={(e) => setBill(e.target.value)}
            />
          </div>
        </section>

        <section className="field">
          <label>Tip</label>
          <div className="quick-tips">
            {QUICK_TIPS.map((pct) => (
              <button
                key={pct}
                type="button"
                className={`chip ${customTip === '' && tipPercent === pct ? 'chip-active' : ''}`}
                onClick={() => handleQuickTip(pct)}
              >
                {pct}%
              </button>
            ))}
          </div>
          <div className="input-wrap custom-tip">
            <input
              id="customTip"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              placeholder="Custom %"
              value={customTip}
              onChange={(e) => setCustomTip(e.target.value)}
            />
            <span className="suffix">%</span>
          </div>
        </section>

        <section className="field">
          <label>Number of people</label>
          <div className="stepper">
            <button
              type="button"
              className="stepper-btn"
              onClick={() => stepPeople(-1)}
              aria-label="Decrease number of people"
              disabled={people <= 1}
            >
              −
            </button>
            <span className="stepper-value">{people}</span>
            <button
              type="button"
              className="stepper-btn"
              onClick={() => stepPeople(1)}
              aria-label="Increase number of people"
            >
              +
            </button>
          </div>
        </section>

        <section className="results">
          <div className="result-row">
            <span>Tip amount</span>
            <strong>${formatMoney(tipAmount)}</strong>
          </div>
          <div className="result-row">
            <span>Total</span>
            <strong>${formatMoney(total)}</strong>
          </div>
          <div className="divider" />
          <div className="result-row highlight">
            <span>Tip / person</span>
            <strong>${formatMoney(tipPerPerson)}</strong>
          </div>
          <div className="result-row highlight big">
            <span>Total / person</span>
            <strong>${formatMoney(totalPerPerson)}</strong>
          </div>
        </section>
      </div>
      <footer className="footer">Built with Vite + React</footer>
    </main>
  )
}
