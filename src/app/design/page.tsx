import { primitives, semantics } from "@/styles/tokens";
import { Button } from "@/components/ui/button";
import { Search, ChevronRight } from "lucide-react";

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-background-default-default text-text-default-default p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-16">
        <header className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Design System</h1>
          <p className="text-text-default-secondary text-lg">
            Tokens and variables generated from Figma.
          </p>
        </header>

        {/* Primitives Section */}
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold border-b border-border-default-default pb-2">
              Primitives
            </h2>
            <p className="text-text-default-secondary">
              Base color palette mapped from hex values.
            </p>
          </div>
          
          <div className="space-y-8">
            {Object.entries(primitives).map(([group, weights]) => (
              <div key={group} className="space-y-4">
                <h3 className="text-xl font-semibold capitalize">{group}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-4">
                  {Object.entries(weights).map(([weight, hex]) => (
                    <div key={weight} className="space-y-2">
                      <div 
                        className="h-16 w-full rounded-md shadow-sm border border-border-default-default"
                        style={{ backgroundColor: hex }}
                      />
                      <div className="text-xs space-y-1">
                        <div className="font-semibold">{weight === 'DEFAULT' ? group : `${group}-${weight}`}</div>
                        <div className="text-text-default-secondary">{hex}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Semantics Section */}
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold border-b border-border-default-default pb-2">
              Semantic Tokens
            </h2>
            <p className="text-text-default-secondary">
              Usage-based tokens mapped to primitives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(semantics).map(([name, variable]) => {
              // Extract the primitive name from var(--color-xxx)
              const primitiveName = variable.replace('var(--color-', '').replace(')', '');
              
              return (
                <div key={name} className="flex items-center gap-4 p-4 rounded-xl border border-border-default-default bg-background-default-secondary">
                  <div 
                    className="w-12 h-12 rounded-full border border-border-default-default shrink-0 shadow-sm"
                    style={{ backgroundColor: variable }}
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="font-medium text-sm truncate" title={name}>
                      {name}
                    </span>
                    <span className="text-xs text-text-default-secondary truncate">
                      {primitiveName}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Components Section */}
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold border-b border-border-default-default pb-2">
              Components
            </h2>
            <p className="text-text-default-secondary">
              React UI Components referencing our design tokens.
            </p>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold capitalize">Button</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Primary */}
                <div className="space-y-4 p-6 border border-border-default-default rounded-xl bg-background-default-default">
                  <h4 className="font-medium text-text-default-secondary border-b border-border-default-default pb-2">Primary</h4>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button variant="primary" size="medium">Medium</Button>
                    <Button variant="primary" size="small">Small</Button>
                    <Button variant="primary" size="medium" disabled>Disabled</Button>
                    <Button variant="primary" size="medium" iconStart={<Search size={16} />}>Search</Button>
                    <Button variant="primary" size="small" iconEnd={<ChevronRight size={16} />}>Next</Button>
                  </div>
                </div>

                {/* Neutral */}
                <div className="space-y-4 p-6 border border-border-default-default rounded-xl bg-background-default-secondary">
                  <h4 className="font-medium text-text-default-secondary border-b border-border-default-default pb-2">Neutral</h4>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button variant="neutral" size="medium">Medium</Button>
                    <Button variant="neutral" size="small">Small</Button>
                    <Button variant="neutral" size="medium" disabled>Disabled</Button>
                    <Button variant="neutral" size="medium" iconStart={<Search size={16} />}>Search</Button>
                    <Button variant="neutral" size="small" iconEnd={<ChevronRight size={16} />}>Next</Button>
                  </div>
                </div>

                {/* Subtle */}
                <div className="space-y-4 p-6 border border-border-default-default rounded-xl bg-background-default-default">
                  <h4 className="font-medium text-text-default-secondary border-b border-border-default-default pb-2">Subtle</h4>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button variant="subtle" size="medium">Medium</Button>
                    <Button variant="subtle" size="small">Small</Button>
                    <Button variant="subtle" size="medium" disabled>Disabled</Button>
                    <Button variant="subtle" size="medium" iconStart={<Search size={16} />}>Search</Button>
                    <Button variant="subtle" size="small" iconEnd={<ChevronRight size={16} />}>Next</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
