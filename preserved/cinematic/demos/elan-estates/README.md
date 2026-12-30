# ÉLAN Estates

A fictional luxury real estate demonstration by RayneOps. The site presents three illustrative Dubai residences with original, generated architectural imagery. Locations are real. The listings, prices, availability and floor plans are fictional.

## Running the demo

Follow the [root README](../../README.md) to start RayneOps. Open `/work/real-estate` on the root server.

The collection accepts `?location=Palm%20Jumeirah`. The contact page accepts a `property` slug and optional `intent=viewing`.

## Form integration

The demo validates the enquiry in the browser, shows a confirmation and clears the fields. It does not send or store data. `components/enquiry-form.tsx` marks the point to call a future server-side handler. Implement server-side validation and CRM delivery before changing the initiation button or confirmation to say the enquiry was sent. Keep integration credentials on the server.

The locally hosted Cormorant Garamond and Manrope fonts are distributed under the SIL Open Font License. License texts are included in `fonts/`.
