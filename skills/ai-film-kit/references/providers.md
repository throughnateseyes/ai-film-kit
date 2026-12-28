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

Checked December 2026. Tool names are examples of what to look for, not a dependency.

| Provider | How an agent reaches it | Price first | Read back a job | Watch for |
|---|---|---|---|---|
| fal | MCP connector or API, billed in USD | `estimate_cost`, `get_pricing` | request history, about 90 days | running a model charges at once; exact endpoint ids; image, edit and reference modes are often separate endpoints |
| Runway | MCP connector, billed in credits | `estimate_cost` for images and video | `get_task` | host local files through its upload first; add-on charges for reference images |
| Sunra | MCP connector, billed in credits | `estimate_cost`; create calls return a plan to confirm | `get_job` | `auto_confirm` spends without a second step; personal and team credits are separate payers; some models need a plan |
| Melius | canvas you share with the agent; MCP connector, CLI or API; team credits | its docs show no general estimate tool, so read the options in `model_list` and calculate | `run_get` and `canvas_content` with versions | say "exactly one version"; keep one node per shot, named with the shot ID; wire sheets and plates into the shots that use them |
| Anything else | its MCP server, CLI, API, or the person pasting prompts into its website | its pricing page | its history page | if the person runs jobs by hand, give one paste-ready prompt plus settings per job and ask for the result file |

We have made films on fal and Runway and planned one on Sunra. The Melius row comes from its public docs and has not been tested on a film yet.

## Prices in the film's budget

Write costs in the unit the provider bills (credits or dollars) and never compare credits between providers: convert to money first. Read the real charge from the first job of a batch and correct the rest of the estimate. Reference images and high resolutions often cost more than the headline price.
