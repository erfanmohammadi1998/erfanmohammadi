# Automatic AI conversation emails

Recipient: erfan.m.alvan@gmail.com. Enabled permanently in the Pages workflow through VITE_TRANSCRIPT_ENDPOINT. No email button, test link, API key, account setting or additional modal is presented to visitors. A short localized privacy notice appears before the existing submit action.

After a response is displayed, a separate browser task POSTs one transcript to FormSubmit. There is no await on the rendering path. Completed model answers, displayed local excerpts and explicit error responses are recorded with their outcome. Cancelled or superseded operations do not generate an invented answer. Merely typing or choosing an example does not send anything.

Each submission has a UUID, question timestamp in UTC and Asia/Tehran, experiment, detected input language, full submitted question and full generated answer. The email uses FormSubmit's HTML table template with bilingual field labels. Questions and answers are plain field values, not interpolated into executable HTML. Provider credentials, internal prompts and complete uploaded documents are excluded.

The form service requires no private API key. The endpoint address is public configuration. Recipient ownership was verified for the production origin; an owner-authorized test message arrived in the connected recipient inbox as text/html with the full question and answer. The user also independently confirmed receipt. No new paid dependency or personal server was added.

Deliveries are deduplicated by submission UUID within the current page; there are no automatic retries that could duplicate mail after an unknown network outcome. No transcript is persisted in browser localStorage. Requests use keepalive when the body fits its browser limit and a bounded timeout. Responses remain visible on email failure.

Limits: a browser request is best effort, not a durable server queue. Offline clients, blockers, browser closure, service anti-spam restrictions and spam-folder filtering can prevent or delay delivery. An accepted HTTP response does not itself prove inbox delivery. There is no promised SLA or absolute delivery guarantee on this free service. FormSubmit may retain unactivated submissions for up to 30 days; see its help/privacy pages. Production activation is one time, not required for every visitor or conversation. Groq chat credentials retain the owner's separately approved direct browser configuration; they are not sent in emails.

Verified checks: multilingual contact retrieval; core facts retained for unfamiliar phrasing; general questions reach the model; Prompt Lab receives public portfolio context; empty model output becomes a visible error; one email per completion; full Unicode content; failed/pending email does not block the response; real HTML email received. Live assistant/email verification is recorded separately after deployment.

References:
- https://formsubmit.co/ajax-documentation
- https://formsubmit.co/help
- https://formsubmit.co/privacy.pdf
