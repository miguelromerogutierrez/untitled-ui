import { Button } from './components/Button'
import { defaultTheme } from './theme/default/themes.css'

export function App() {
  return (
    <div className={defaultTheme}>
      <div style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
        <h1>Untitled UI React Components</h1>
        <p>Development environment for the design system</p>

        <section style={{ marginTop: '3rem' }}>
          <h2>Vanilla Extract Buttons (Build-time Theme)</h2>
          <p style={{ fontSize: '0.875rem', color: '#666', marginBottom: '1rem' }}>
            Styled with @vanilla-extract/css createTheme and theme contracts
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="success">Success</Button>
            <Button variant="warning">Warning</Button>
            <Button variant="error">Error</Button>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </section>

        <section style={{ marginTop: '3rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '6px' }}>
          <h2>Theme System Comparison</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
            <div>
              <h3>Vanilla Extract Theme</h3>
              <ul style={{ fontSize: '0.875rem', lineHeight: '1.5' }}>
                <li>Build-time CSS generation</li>
                <li>Zero runtime overhead</li>
                <li>Type-safe theme contracts</li>
                <li>CSS custom properties</li>
                <li>Perfect for static themes</li>
              </ul>
            </div>
            <div>
              <h3>Runtime Theme System</h3>
              <ul style={{ fontSize: '0.875rem', lineHeight: '1.5' }}>
                <li>Dynamic theme switching</li>
                <li>React Context integration</li>
                <li>Runtime theme access</li>
                <li>Component-level theming</li>
                <li>Perfect for dynamic themes</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}