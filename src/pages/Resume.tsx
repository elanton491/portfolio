import '../styles/Resume.scss'

const resumePdf = `${import.meta.env.BASE_URL}eric-lanton-resume.pdf`

function Resume() {
  return (
    <main className="resume-page" aria-labelledby="resume-title">
      <div className="resume-page__toolbar">
        <h1 id="resume-title" tabIndex={-1}>Eric Lanton’s résumé</h1>
        <a href={resumePdf}>Open PDF</a>
      </div>
      <object
        className="resume-page__pdf"
        data={`${resumePdf}#page=1&view=FitH&toolbar=0`}
        type="application/pdf"
        aria-label="Eric Lanton’s résumé PDF"
      >
        <p><a href={resumePdf}>Read Eric Lanton’s résumé (PDF)</a></p>
      </object>
    </main>
  )
}

export default Resume
