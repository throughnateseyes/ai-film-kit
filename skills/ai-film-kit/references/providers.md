# Working with any provider

The workflow never depends on one company. It depends on a handful of abilities. At the start of a film, find out which tools are connected, fill in the table below for them, and write the answers in the film's notes. If the person has several providers, compare the same model on each before spending.

## What the film needs, and what to look for

| Need | Look for | If it is missing |
|---|---|---|
| Know the model's real limits | a model list, schema or model-info tool | the model's docs page; never memory |
| Price a job before running it | an estimate or pricing tool, or a price shown on a plan you must confirm | work it out from the price list, say it is a calculation, and read the balance after the first job |
| Read the balance | account or balance tool | ask the person to read it to you |
| Make a still from text | text-to-image | required |
| Keep a character or look | reference images on the image model | write the design in words, word for word the same each time |
| Change one thing in a still | an image edit model | generate fresh from the anchor |
| Animate a still | start frame on the video model | required |
| Land on an exact picture | end frame | cut before the drift, or trim |
| Hold a cast across a take | reference images on the video model | a reference sheet as the start frame (`prompting.md`) |
| Draft cheaply | a 360-480p, draft or fast tier | shorter pilots |
| Get your files in | upload tool, or a public link | ask the person to add the file in the provider's app |
| Read back what was sent | job details or request history | your own film log is then the only record |
| Finish | upscaler | render the locked shots at final quality |

## Where the cheap option hides

`SKILL.md` requires a price check before every quote. These are the places it is usually missed:

- **The default setting.** Tools tend to open on 720p or 1080p. The default is a starting point for the search, never the quote.
- **A draft or preview mode under another name:** a `draft` flag, a "preview" tier, or a 360p or 480p entry that only the signed-in model options or schema show.
- **A sibling model:** fast, flash, mini, turbo or standard beside the main one, listed separately. It may look different, so not when the person chose the main one for its style.
- **Another provider.** The same model can cost a different amount. Convert to money; if you can't find what a credit is worth, say so.
- **Stills.** A test frame rarely needs 2K or a flagship model. Try the cheap one and pay more only for a still that misses.
- **Charges that add up:** sound, reference images, a minimum charge, several versions per run.

Then look at the road to full quality. Some providers finish the exact draft you approved; others make a new take from the same prompt. If the choice is close, prefer the draft that can be finished or upscaled.

**A real miss.** A 5-second test was quoted at 1,080 credits because the model opened on 1080p. The same model had a 480p draft tier at 290, visible only after signing in. Together with leaving a second clip until the first one worked, that took the test from about 2,800 credits to about 610.

## Rules that hold everywhere

1. **Discover, don't assume.** Tool names, ids, prices and limits change monthly. Read them live. The same model can take reference images on one provider and none on another.
2. **Estimate, show, wait, submit.** Nothing paid is submitted before the person's go. Learn how this provider confirms: some charge the moment a tool is called, some return a plan that needs a second call, some have an auto-confirm flag. Leave auto-confirm off.
3. **One output per item** unless the person asked for options. Set the count yourself; some tools remember an earlier batch size.
4. **A submitted job is spent money.** Many cannot be cancelled. If a call times out, look the job up before sending it again.
5. **Save the job's full id and its settings straight away**, then download the full-size file as soon as it is ready. Result links often expire.
6. **Start and end frames must have the output's shape.** Many models follow the frame rather than the ratio you asked for.
7. **Never switch model, provider or payer without asking.**
8. **A refusal is an answer.** If moderation rejects a job, don't send it again reworded to slip past; tell the person and change the shot.
9. **Keep keys out of files.** API keys never go in the film folder, the log or a prompt.

## Notes on providers we have used or read up on

Checked December 2026. As an example of why to compare, 5 seconds of Kling 4.5 on December 31, 2026 was 33 credits at 480p and 123 at 1080p on Sunra, 33 at 480p on Runway, $0.33 and $1.23 on fal, and 290 and 1,080 on Melius. The credits are different sizes. Tool names are examples of what to look for, not a dependency.

| Provider | How an agent reaches it | Price first | Read back a job | Watch for |
|---|---|---|---|---|
| fal | MCP connector or API, billed in USD | `estimate_cost`, `get_pricing` | request history, about 90 days | running a model charges at once; exact endpoint ids; image, edit and reference modes are often separate endpoints |
| Runway | MCP connector, billed in credits | `estimate_cost` for images and video | `get_task` | host local files through its upload first; add-on charges for reference images |
| Sunra | MCP connector, billed in credits | `estimate_cost`; create calls return a plan to confirm | `get_job` | `auto_confirm` spends without a second step; personal and team credits are separate payers; some models need a plan |
| Melius | canvas you share with the agent; MCP connector, CLI or API; team credits | sign in and read every resolution and tier in `model_list`; the public price and the signed-out page can leave out the draft tier | `run_get` and `canvas_content` with versions | say "exactly one version"; keep one node per shot, named with the shot ID; wire sheets and plates into the shots that use them |
| Anything else | its MCP server, CLI, API, or the person pasting prompts into its website | its pricing page | its history page | if the person runs jobs by hand, give one paste-ready prompt plus settings per job and ask for the result file |

We have made films on fal and Runway and planned one on Sunra. On Melius we have made test stills and read signed-in prices, but not finished a film.

## Prices in the film's budget

Write costs in the unit the provider bills (credits or dollars) and never compare credits between providers: convert to money first, using what the person's own plan pays per credit. Read the real charge from the first job of a batch and correct the rest of the estimate. Reference images and high resolutions often cost more than the headline price.
