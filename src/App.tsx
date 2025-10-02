import { Button } from './components/Button'
import { GroupButtons } from './components/GroupButtons'
import { Select } from './components/Select'
import { Field } from './components/Field'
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

        <section style={{ marginTop: '3rem' }}>
          <h2>Group Buttons</h2>
          <p style={{ fontSize: '0.875rem', color: '#666', marginBottom: '1rem' }}>
            Compound component for grouping buttons together
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Text Buttons</h3>
              <GroupButtons>
                <GroupButtons.Button>Option 1</GroupButtons.Button>
                <GroupButtons.Button>Option 2</GroupButtons.Button>
                <GroupButtons.Button>Option 3</GroupButtons.Button>
              </GroupButtons>
            </div>
            
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>With Icons</h3>
              <GroupButtons>
                <GroupButtons.Button>
                  <span>◐</span>
                  Radio 1
                </GroupButtons.Button>
                <GroupButtons.Button>
                  <span>◐</span>
                  Radio 2
                </GroupButtons.Button>
                <GroupButtons.Button>
                  <span>◐</span>
                  Radio 3
                </GroupButtons.Button>
              </GroupButtons>
            </div>
            
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Icon Only</h3>
              <GroupButtons>
                <GroupButtons.Button aria-label="Previous">←</GroupButtons.Button>
                <GroupButtons.Button aria-label="Add">+</GroupButtons.Button>
                <GroupButtons.Button aria-label="Next">→</GroupButtons.Button>
              </GroupButtons>
            </div>
          </div>
        </section>

        <section style={{ marginTop: '3rem' }}>
          <h2>Select Component</h2>
          <p style={{ fontSize: '0.875rem', color: '#666', marginBottom: '1rem' }}>
            Dropdown selection component with consistent styling and accessibility
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '1rem', maxWidth: '400px' }}>
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Basic Select</h3>
              <Select placeholder="Choose an option">
                <option value="option1">Option 1</option>
                <option value="option2">Option 2</option>
                <option value="option3">Option 3</option>
              </Select>
            </div>
            
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>With Field Wrapper</h3>
              <Field>
                <Field.Label htmlFor="country-select">Country</Field.Label>
                <Select id="country-select" placeholder="Select a country">
                  <option value="us">United States</option>
                  <option value="ca">Canada</option>
                  <option value="uk">United Kingdom</option>
                  <option value="fr">France</option>
                </Select>
                <Field.Message>Choose your current country</Field.Message>
              </Field>
            </div>
            
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Error State</h3>
              <Field state="error">
                <Field.Label htmlFor="error-select">Required Field</Field.Label>
                <Select id="error-select" error defaultValue="">
                  <option value="" disabled>Please select...</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </Select>
                <Field.Message>This field is required</Field.Message>
              </Field>
            </div>
            
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Disabled State</h3>
              <Field>
                <Field.Label htmlFor="disabled-select">Disabled Select</Field.Label>
                <Select id="disabled-select" disabled defaultValue="option1">
                  <option value="option1">Option 1</option>
                  <option value="option2">Option 2</option>
                </Select>
                <Field.Message>This field is disabled</Field.Message>
              </Field>
            </div>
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