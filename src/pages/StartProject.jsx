

import { PageMeta } from '../components/ui/PageMeta'
import { pageMeta } from '../content/site'

export function StartProject() {
  return (
    <PageMeta
      title={pageMeta.startProject.title}
      description={pageMeta.startProject.description}
    />
  )
}
