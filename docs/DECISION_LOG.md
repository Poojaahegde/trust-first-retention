# Decision Log

## D-01 — Optimize durable retained value, not save clicks

**Chosen:** Count an accepted alternative only after 30 days and a meaningful action.  
**Rejected:** Immediate “cancel reversal” rate.  
**Why:** A click can represent confusion, delay, or accidental renewal. The product should reward recovered value.

## D-02 — Show at most one alternative

**Chosen:** Reason-matched response or no offer.  
**Rejected:** Carousel of pause, discount, annual, basic, and support options.  
**Why:** A wall of options transfers optimization work to a customer who has already made a decision.

## D-03 — Keep reason optional

**Chosen:** Structured reason with a visible skip.  
**Rejected:** Require reason before cancellation.  
**Why:** Research value does not justify blocking the user's job.

## D-04 — Bundle clarity and relevance in the first test

**Chosen:** Test the complete experience first.  
**Rejected:** Multivariate test across copy, reason, offer, and confirmation.  
**Why:** The MVP tests the product thesis. Component isolation is useful only after the bundle proves value and safety.

## D-05 — Fail open when offer systems fail

**Chosen:** Render cancellation without an offer after 300 ms.  
**Rejected:** Retry eligibility or block the page.  
**Why:** Commercial infrastructure cannot become an exit gate.

## D-06 — No discount for trust concerns

**Chosen:** Show data controls or direct support in parallel with cancellation.  
**Rejected:** Price incentive.  
**Why:** A discount does not address the stated job and signals that the concern was not heard.

