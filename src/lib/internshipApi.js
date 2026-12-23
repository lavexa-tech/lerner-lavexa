
import { supabase } from './supabase'

export const isInternshipServiceConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL &&
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
)

export async function submitInternshipApplication(application) {
  if (!isInternshipServiceConfigured) {
    throw new Error('Supabase is not configured. Please try again later.')
  }

  let resumePath = null

  // Upload resume if provided
  if (application.resume) {
    const file = application.resume
    const extension = file.name.split('.').pop().toLowerCase()
    const filePath = `applications/${crypto.randomUUID()}.${extension}`

    const { data: uploadData, error: uploadError } =
      await supabase.storage
        .from('resumes')
        .upload(filePath, file, {
          contentType: file.type,
          upsert: false,
        })

    if (uploadError) {
      throw new Error('Resume upload failed: ' + uploadError.message)
    }

    resumePath = uploadData.path
  }

  // Save application details
  const { error } = await supabase
    .from('internship_applications')
    .insert({
      full_name: application.name,
      email: application.email,
      phone: application.phone,
      qualification: application.education,
      internship_track: application.track,
      motivation: application.motivation,
      resume_path: resumePath,
    })

  if (error) {
    throw new Error('Application submission failed: ' + error.message)
  }
}
