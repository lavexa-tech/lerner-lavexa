
import { supabase } from './supabase'

export async function submitProjectIntake(payload) {
  const { error } = await supabase
    .from('project_intakes')
    .insert({
      full_name: payload.name,
      email: payload.email,
      company: payload.company,
      budget: payload.budget || null,
      tracks: payload.tracks,
      scope: payload.scope,
      source_website: 'learner-lavexa',
    })

  if (error) {
    console.error('Project enquiry submission failed:', error.message)
    throw new Error('Unable to submit project enquiry. Please try again later.')
  }

  return { ok: true }
}
