module.exports = async ({ github, context, core }) => {
  const pull = context.payload.pull_request;
  const { owner, repo } = context.repo;
  const escaped = RegExp.escape(owner);
  const pattern = new RegExp(String.raw`^(?:Issue:\s*|Refs\s+)(?:#|${escaped}\/([A-Za-z0-9_.-]+)#|https:\/\/github\.com\/${escaped}\/([A-Za-z0-9_.-]+)\/issues\/)([1-9]\d*)\.?$`, "i");
  const body = (pull.body ?? '').replace(/^(?:[ \t]*\r?\n|[ \t]*<!--[\s\S]*?-->[ \t]*(?:\r?\n|$))*/, '');
  const declaration = pattern.exec(body.split(/\r?\n/, 1)[0].trimEnd());

  if (declaration) {
    const [, qualifiedRepo, urlRepo, number] = declaration;
    const issueRepo = qualifiedRepo ?? urlRepo ?? repo;
    const issueNumber = Number(number);
    if (!Number.isSafeInteger(issueNumber)) {
      core.setFailed('Use the number of a GitHub issue.');
      return;
    }
    if (issueRepo.toLowerCase() !== repo.toLowerCase()) {
      core.notice(`Declared cross-repository issue: https://github.com/${owner}/${issueRepo}/issues/${number}`);
      return;
    }
    try {
      const { data } = await github.rest.issues.get({ owner, repo, issue_number: issueNumber });
      if (data.pull_request) core.setFailed('The declared number belongs to a pull request. Use an issue number.');
      else core.info(`Tracking issue: ${data.html_url}`);
    } catch (error) {
      if (error.status !== 404) throw error;
      core.setFailed('The declared issue could not be found in this repository.');
    }
    return;
  }

  if (pull.user.type === 'Bot' && pull.user.login === 'renovate[bot]') {
    const issues = await github.paginate(github.rest.issues.listForRepo, {
      owner, repo, creator: pull.user.login, state: 'open',
    });
    const dashboards = issues.filter(issue => !issue.pull_request && issue.title === 'Dependency Dashboard');
    if (dashboards.length === 1) {
      core.info(`Renovate tracking issue: ${dashboards[0].html_url}`);
      return;
    }
  }

  core.setFailed('Start the PR description with Issue: #123 or Issue: followed by the full GitHub issue URL.');
}
