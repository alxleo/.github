Issue: <!-- #123 for this repository, or the full URL for an issue in another repository. -->

<!--
Attention box. Put one box here when the approver must look closely before they approve, merge or apply. Leave it out otherwise: a box on routine work teaches people to skip it. Use the first kind that applies.

- CAUTION: it deletes or replaces live data, a login or a running resource, a revert would not restore what it changes, or a mistake could lock people out or stop a shared service.
- WARNING: steps must happen in a set order, access gets wider, or a safety check gets weaker.

Name the exact thing, what happens to it, and what to check first.

> [!CAUTION]
> **Deletes the example login.** Its credentials stop working at the apply. Before approving, check that nothing else signs in with it.

> [!WARNING]
> **Release the client first.** The old version fails once this merges. Before merging, check that the new version is installed.
-->

<!--
Give the reviewer the change, reason, milestone progress where applicable, risk and review focus in at most 120 words of visible prose, including prose in tables and diagrams. Short labels, values, resource names and legends are exempt. For low-risk config, value, documentation or revert changes a plain revert undoes, use at most 60 words, one short comparison, and omit empty sections. Use the full form for changes to components, dependencies, schemas, credentials, permissions or authentication, or when rollback is separate.

For a behavior change, compare the same task, starting state and action. Mark unobserved results as expected. Match the view, viewport and timing for screenshots. Use a short recording for interactions, a diagram for flow or failure paths, and a table or code block for exact values or output. Label units and conditions. Describe visuals in text and use no emoji. For UI changes, put paired captures in the comparison. Name the affected view and any capture gap. Use synthetic examples where captures could expose data.

For a template change, run the consumer's renderer on matched base and candidate inputs before merge. Link the repeatable check and attach paired screenshots for visual output or a rendered diff and native validation for machine-readable output.
-->

| | |
| --- | --- |
| **What this does** | <!-- One sentence on what changes for the user or maintainer. --> |
| **Affected services** | <!-- Name the services changed directly and any others whose availability, access or behaviour could change. For shared infrastructure, describe the full affected group. State any expected interruption. Write None if no services are affected. Keep this row in the short form too. --> |
| **Why this is needed** | <!-- What happens if we wait? Explain why this approach now. If another option was credible, name what tipped the choice. --> |
| **Milestone progress** | <!-- Link the milestone or its acceptance issue. Name the completion criterion this PR advances and the remaining gap, if any. Omit this row if the work has no milestone. --> |
| **Newly added** | <!-- Name each new package, service, container, network route, open port, outside connection, credential or permission, and why it is needed. Write None when there are none, in the short form too. --> |
| **Risk / undo** | <!-- Low, Medium or High, what could go wrong, and how to undo the change. --> |
| **Review** | <!-- Ask the question most likely to change the decision. Link directly to what the reviewer should inspect. If independent review applies, link findings and give the reviewed scope and outcome. --> |

<!--
Keep decisions, failures and material gaps visible here. Lead with when the item matters, such as Before merge or Before rollout. Name the affected path, consequence, owner and next action. For a decision, give the choice and your default. If a physical-device check remains, give it a visible heading such as Tablet check. Name the user path, expected result, who will run it and when.
-->

| Scenario or scope | Before | After |
| --- | --- | --- |
| <!-- Same task or item --> | <!-- Previous result --> | <!-- New result --> |

<!--
Expected plan. Include this table when merging or applying changes live infrastructure, access or runtime configuration. List changed settings with their exact old and new values in the Before and After table above. Name every resource here so the approver can match it against the real plan. Take the counts from a real plan or a rehearsal, and say which. Add a row when other merged work will show in the same plan.

**Expected plan** · stop if the real one differs

| When | Add | Change | Destroy or replace |
| --- | --- | --- | --- |
| This change alone | 0 | 1: `example-policy` | 1: `example-login` |
-->

<details>
<summary>Checks and evidence</summary>

<!--
Start with unresolved items. For consequential behavior, give the starting state or input, action and expected result so someone can replay the check. State what you observed and where. Link directly to the relevant run or preview and say what to inspect. Label author-reported results when the run is unavailable. Use GitHub Checks for routine CI and link longer evidence from the claim it supports.

Add the evidence that applies:
- Artifact or build output: Link the job or spec and matched reports from the real before and after artifacts. State what the comparison showed.
- Device or live rollout: Give the device or owning system, applied revision and observed behavior. Identify simulations or desktop results and say which path still needs a physical or live check.
- New dependency, component or process: Link the required decision. Say which simpler option was ruled out and the work people can stop doing.
- Project checks: Follow the repository's documented commands. Name checks that were skipped or weakened. For agent-run review or checks, name the model and effort when that affects how the evidence should be read.

A Gap leaves something important unknown. Failed means you observed a problem. Pending names a later stage and owner. Verified means you observed the stated result on the named path.
-->

| Status | Check and expected result | Observed result or next action |
| --- | --- | --- |
| <!-- Gap, Failed, Pending or Verified --> | <!-- Starting state, action and expected result --> | <!-- Observation and evidence, or what to check next --> |

</details>
