import { Box, Braces, Coffee, Database, History, ShoppingBag } from 'lucide-react'
import type { Project } from '../data/projects'

export function ProjectArt({ project }: { project: Project }) {
  if (project.id === 'stock') {
    return (
      <div className="project-art stock-art" aria-hidden="true" lang="en">
        <div className="art-window">
          <div className="art-title"><span><Box size={15} /> Smart Stock</span><span>Forecast</span></div>
          <div className="art-chart">
            <div className="chart-bars">
              <i style={{ height: '32%' }} /><i style={{ height: '49%' }} /><i style={{ height: '43%' }} /><i style={{ height: '67%' }} />
              <i style={{ height: '56%' }} /><i style={{ height: '76%' }} /><i style={{ height: '70%' }} /><i className="projected" style={{ height: '84%' }} />
            </div>
          </div>
          <div className="art-legend"><span><i />Sales history</span><span><i />Forecast</span></div>
        </div>
        <div className="art-pipeline"><span><Database size={14} /> SQL Server</span><b>·</b><span><Braces size={14} /> ASP.NET Core</span><b>·</b><span><Box size={14} /> Python</span></div>
      </div>
    )
  }

  const Icon = project.id === 'coffee' ? Coffee : project.id === 'shop' ? ShoppingBag : History
  const steps = {
    coffee: ['Orders', 'Queue', 'POS'],
    shop: ['Catalog', 'Cart', 'Checkout'],
    history: ['Filter', 'Table', 'Details'],
  }[project.id]

  return (
    <div className={'project-art small-art art-' + project.id} aria-hidden="true" lang="en">
      <div className="mini-window">
        <div className="mini-bar"><div className="window-dots"><i /><i /><i /></div><span>{project.title === 'Warehouse Management System' ? 'WMS' : project.code}</span></div>
        <div className="mini-body"><span className="mini-icon"><Icon size={24} /></span><div className="mini-flow">
          {steps.map(step => <span key={step}>{step}</span>)}
        </div></div>
      </div>
    </div>
  )
}
