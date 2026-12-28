import React from 'react';

const card: React.CSSProperties = {
  background: 'var(--surface-default-secondary)',
  border: 'var(--border-width-md) solid var(--border-default)',
  borderRadius: 'var(--radius-xl)',
  padding: 24,
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
};

const PRIMITIVE_RAMPS: Array<{ name: string; steps: Array<[string, string]> }> = [
  {
    name: 'Indigo (Primary)',
    steps: [
      ['25', '#F4F6FD'], ['50', '#E8EDFB'], ['100', '#D2DCF7'], ['200', '#A5B8EF'], ['300', '#7795E8'], ['400', '#4A71E0'],
      ['500', '#1D4ED8'], ['600', '#173EAD'], ['700', '#112F82'], ['800', '#0C1F56'], ['850', '#091741'], ['900', '#06102B'], ['950', '#030816'],
    ],
  },
  {
    name: 'Green (Success)',
    steps: [
      ['25', '#F4FCF3'], ['50', '#E9F9E8'], ['100', '#D3F3D1'], ['200', '#A8E7A2'], ['300', '#7CDC74'], ['400', '#51D045'],
      ['500', '#25C417'], ['600', '#1E9D12'], ['700', '#16760E'], ['800', '#0F4E09'], ['850', '#0B3B07'], ['900', '#072705'], ['950', '#041402'],
    ],
  },
  {
    name: 'Red (Error)',
    steps: [
      ['25', '#FEF3F3'], ['50', '#FCE7E7'], ['100', '#F9CFCF'], ['200', '#F3A0A0'], ['300', '#ED7070'], ['400', '#E74141'],
      ['500', '#E11111'], ['600', '#B40E0E'], ['700', '#870A0A'], ['800', '#5A0707'], ['850', '#440505'], ['900', '#2D0303'], ['950', '#170202'],
    ],
  },
  {
    name: 'Amber (Warning)',
    steps: [
      ['25', '#FDF8F3'], ['50', '#FBF1E6'], ['100', '#F7E4CD'], ['200', '#F0C99B'], ['300', '#E8AD6A'], ['400', '#E19238'],
      ['500', '#D97706'], ['600', '#AE5F05'], ['700', '#824704'], ['800', '#573002'], ['850', '#412402'], ['900', '#2B1801'], ['950', '#160C01'],
    ],
  },
  {
    name: 'Grey (Neutral)',
    steps: [
      ['25', '#F9F9F9'], ['50', '#F2F2F2'], ['100', '#E5E5E5'], ['200', '#CBCBCB'], ['300', '#B1B1B1'],
      ['400', '#979797'], ['500', '#7D7D7D'], ['600', '#646464'], ['700', '#4B4B4B'], ['800', '#323232'], ['850', '#262626'], ['900', '#191919'], ['950', '#0D0D0D'],
    ],
  },
];

const SEMANTIC_GROUPS: Array<{ title: string; tokens: Array<[string, string, string]> }> = [
  {
    title: 'surface/* (14)',
    tokens: [
      ['--surface-page', 'White / Neutral 900', '#FFFFFF'],
      ['--surface-default-primary', 'White / Neutral 900', '#FFFFFF'],
      ['--surface-default-secondary', 'Neutral 25 / 850', '#F9F9F9'],
      ['--surface-action', 'Primary 500 / 500', '#1D4ED8'],
      ['--surface-action-hover', 'Primary 600 / 600', '#173EAD'],
      ['--surface-action-hover-light', 'Primary 100 / 800', '#D2DCF7'],
      ['--surface-active', 'Primary 50 / 200', '#E8EDFB'],
      ['--surface-success', 'Success 100 / 200', '#D3F3D1'],
      ['--surface-success-subtle', 'Success 50 / 900', '#E9F9E8'],
      ['--surface-error', 'Error 100 / 200', '#F9CFCF'],
      ['--surface-error-subtle', 'Error 25 / 900', '#FEF3F3'],
      ['--surface-warning', 'Warning 100 / 200', '#F7E4CD'],
      ['--surface-warning-subtle', 'Warning 50 / 900', '#FBF1E6'],
      ['--surface-disabled', 'Neutral 100 / 800', '#E5E5E5'],
    ],
  },
  {
    title: 'border/* (12)',
    tokens: [
      ['--border-default', 'Neutral 100 / 800', '#E5E5E5'],
      ['--border-default-secondary', 'Neutral 500 / 850', '#7D7D7D'],
      ['--border-action', 'Primary 500 / 500', '#1D4ED8'],
      ['--border-action-hover', 'Primary 600 / 600', '#173EAD'],
      ['--border-active', 'Primary 200 / 200', '#A5B8EF'],
      ['--border-active-fill', 'Primary 50 / 700', '#E8EDFB'],
      ['--border-success', 'Success 200 / 950', '#A8E7A2'],
      ['--border-success-secondary', 'Success 600 / 850', '#1E9D12'],
      ['--border-error', 'Error 500 / 850', '#E11111'],
      ['--border-warning', 'Warning 400 / 850', '#E19238'],
      ['--border-disabled', 'Neutral 500 / 800', '#7D7D7D'],
      ['--border-focus', 'Primary 500 / 500', '#1D4ED8'],
    ],
  },
  {
    title: 'text/* (17)',
    tokens: [
      ['--text-heading', 'Neutral 900 / 50', '#191919'],
      ['--text-body', 'Neutral 700 / 200', '#4B4B4B'],
      ['--text-caption', 'Neutral 600 / 300', '#646464'],
      ['--text-placeholder', 'Neutral 600 / 400', '#646464'],
      ['--text-on-action', 'White / White', '#FFFFFF'],
      ['--text-on-action-hover', 'White / White', '#FFFFFF'],
      ['--text-action', 'Primary 500 / 700', '#1D4ED8'],
      ['--text-action-hover', 'Primary 600 / 300', '#173EAD'],
      ['--text-active', 'Primary 500 / 200', '#1D4ED8'],
      ['--text-on-active', 'Primary 500 / 700', '#1D4ED8'],
      ['--text-success', 'Success 800 / 200', '#0F4E09'],
      ['--text-on-success', 'Success 700 / 950', '#16760E'],
      ['--text-error', 'Error 700 / 200', '#870A0A'],
      ['--text-on-error', 'Error 700 / 950', '#870A0A'],
      ['--text-warning', 'Warning 700 / 200', '#824704'],
      ['--text-on-warning', 'Warning 700 / 950', '#824704'],
      ['--text-disabled', 'Neutral 400 / 200', '#979797'],
    ],
  },
  {
    title: 'icon/* (13)',
    tokens: [
      ['--icon-default', 'Neutral 700 / 200', '#4B4B4B'],
      ['--icon-caption', 'Neutral 600 / 400', '#646464'],
      ['--icon-placeholder', 'Neutral 600 / 400', '#646464'],
      ['--icon-on-action', 'White / White', '#FFFFFF'],
      ['--icon-on-action-hover', 'White / White', '#FFFFFF'],
      ['--icon-action', 'Primary 500 / 200', '#1D4ED8'],
      ['--icon-action-hover', 'Primary 600 / 300', '#173EAD'],
      ['--icon-active', 'Primary 500 / 200', '#1D4ED8'],
      ['--icon-on-active', 'Primary 500 / 700', '#1D4ED8'],
      ['--icon-success', 'Success 600 / 400', '#1E9D12'],
      ['--icon-error', 'Error 500 / 300', '#E11111'],
      ['--icon-warning', 'Warning 600 / 400', '#AE5F05'],
      ['--icon-disabled', 'Neutral 400 / 400', '#979797'],
    ],
  },
];

const TYPE_SCALE: Array<[string, string, number, string, string]> = [
  ['H1', 'var(--font-heading)', 500, '76px / 92px (Mobile 56/68)', 'var(--h1-size)'],
  ['H2', 'var(--font-heading)', 500, '60px / 72px (Mobile 44/52)', 'var(--h2-size)'],
  ['H3', 'var(--font-heading)', 500, '48px / 56px (Mobile 36/44)', 'var(--h3-size)'],
  ['H4', 'var(--font-heading)', 500, '40px / 48px (Mobile 28/32)', 'var(--h4-size)'],
  ['H5', 'var(--font-heading)', 400, '32px / 40px (Mobile 24/28)', 'var(--h5-size)'],
  ['H6', 'var(--font-heading)', 400, '24px / 28px (Mobile 20/24)', 'var(--h6-size)'],
  ['body-lg', 'var(--font-body)', 400, '20px / 24px (Mobile 16/20)', 'var(--body-lg-size)'],
  ['body-md', 'var(--font-body)', 400, '16px / 20px (Mobile 12/16)', 'var(--body-md-size)'],
  ['body-sm', 'var(--font-body)', 400, '12px / 16px', 'var(--body-sm-size)'],
  ['caption', 'var(--font-body)', 300, '12px / 16px · Light', 'var(--caption-size)'],
];

export const TokensPage: React.FC<{ section: 'primitives' | 'tokens' }> = ({ section }) => {
  if (section === 'primitives') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <section style={card}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 24, margin: 0 }}>Primitives — Color Ramps</h2>
          <p style={{ fontSize: 13, color: 'var(--text-caption)', margin: 0 }}>
            Foundational palette only — never bind directly in UI; bind Semantic tokens instead.
          </p>
          {PRIMITIVE_RAMPS.map(ramp => (
            <div key={ramp.name} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <strong style={{ fontSize: 13 }}>{ramp.name}</strong>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(84px, 1fr))', gap: 8 }}>
                {ramp.steps.map(([step, hex]) => (
                  <div
                    key={step}
                    style={{
                      border: '2px solid var(--border-default)',
                      borderRadius: 4,
                      overflow: 'hidden',
                      background: '#FFFFFF',
                    }}
                  >
                    <div style={{ height: 42, background: hex }} />
                    <div style={{ padding: '4px 6px', fontSize: 11 }}>
                      <div style={{ fontWeight: 600 }}>{step}</div>
                      <div style={{ color: 'var(--text-caption)' }}>{hex}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section style={card}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 24, margin: 0 }}>Primitives — Base Scale (0–32px)</h2>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end' }}>
            {[0, 1, 2, 4, 8, 12, 16, 20, 24, 28, 32].map(px => (
              <div key={px} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{ width: Math.max(8, px), height: Math.max(4, px), background: 'var(--surface-action)', borderRadius: 2 }} />
                <span style={{ fontSize: 11, color: 'var(--text-caption)' }}>{px}px</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Semantic Colors */}
      <section style={card}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 24, margin: 0 }}>Semantic Tokens (56 Color Variables · Light &amp; Dark)</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {SEMANTIC_GROUPS.map(group => (
            <div key={group.title} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <strong style={{ fontSize: 14 }}>{group.title}</strong>
              {group.tokens.map(([cssVar, alias, hex]) => (
                <div
                  key={cssVar}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    padding: '6px 8px',
                    border: '2px solid var(--border-default)',
                    borderRadius: 4,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                    <span
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 2,
                        background: `var(${cssVar})`,
                        border: '1px solid var(--border-default)',
                        flexShrink: 0,
                      }}
                    />
                    <code style={{ fontSize: 11 }}>{cssVar}</code>
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--text-caption)', whiteSpace: 'nowrap' }}>
                    {alias} · {hex}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Alias Geometry & Spacing */}
      <section style={card}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 24, margin: 0 }}>Alias — Spacing, Radii &amp; Border Widths</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <strong style={{ fontSize: 14 }}>Spacing (`4 / 8 / 12 / 16 / 20`)</strong>
            {[
              ['--space-xs', '4px'],
              ['--space-sm', '8px'],
              ['--space-md', '12px'],
              ['--space-lg', '16px'],
              ['--space-xl', '20px'],
              ['--layout-gap', '24px (Mobile 16px)'],
            ].map(([name, val]) => (
              <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <code style={{ fontSize: 12, width: 110 }}>{name}</code>
                <div style={{ height: 12, width: `var(${name})`, background: 'var(--surface-action)', borderRadius: 2 }} />
                <span style={{ fontSize: 12, color: 'var(--text-caption)' }}>{val}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <strong style={{ fontSize: 14 }}>Border Radius (`0 / 1 / 2 / 4 / 8 / 12`)</strong>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {[
                ['--radius-none', '0px'],
                ['--radius-sm', '1px'],
                ['--radius-md', '2px'],
                ['--radius-lg', '4px'],
                ['--radius-xl', '8px'],
                ['--radius-xxl', '12px'],
              ].map(([name, val]) => (
                <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      border: '2px solid var(--border-action)',
                      background: 'var(--surface-active)',
                      borderRadius: `var(${name})`,
                    }}
                  />
                  <code style={{ fontSize: 10 }}>{name.replace('--radius-', '')}</code>
                  <span style={{ fontSize: 10, color: 'var(--text-caption)' }}>{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <strong style={{ fontSize: 14 }}>Border Width (`0 / 1 / 2 / 4`)</strong>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {[
                ['--border-width-none', '0px'],
                ['--border-width-sm', '1px'],
                ['--border-width-md', '2px'],
                ['--border-width-lg', '4px'],
              ].map(([name, val]) => (
                <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      border: `var(${name}) solid var(--border-action)`,
                      background: 'var(--surface-default)',
                      borderRadius: 4,
                    }}
                  />
                  <code style={{ fontSize: 10 }}>{name.replace('--border-width-', '')}</code>
                  <span style={{ fontSize: 10, color: 'var(--text-caption)' }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Responsive Typography */}
      <section style={card}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 24, margin: 0 }}>Responsive Typography (Saira + Inter)</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {TYPE_SCALE.map(([name, family, weight, meta, sizeVar]) => (
            <div
              key={name}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                gap: 16,
                borderBottom: '1px solid var(--border-default)',
                paddingBottom: 8,
              }}
            >
              <span style={{ fontFamily: family, fontWeight: weight, fontSize: `min(${sizeVar}, 40px)` }}>
                {name} — Buy Once, Buy Right
              </span>
              <span style={{ fontSize: 12, color: 'var(--text-caption)', whiteSpace: 'nowrap' }}>{meta}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
