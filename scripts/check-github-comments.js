async function check() {
  const pulls = await fetch('https://api.github.com/repos/piyumikajayasiri/open4cs/pulls?state=all').then(r => r.json());
  console.log('Pulls count:', pulls.length);
  for (const p of (Array.isArray(pulls) ? pulls.slice(0, 10) : [])) {
    console.log('PR #' + p.number + ': ' + p.title + ' (' + p.state + ') by ' + p.user?.login);
  }

  const issues = await fetch('https://api.github.com/repos/piyumikajayasiri/open4cs/issues?state=all').then(r => r.json());
  console.log('Issues count:', issues.length);
  for (const i of (Array.isArray(issues) ? issues.slice(0, 10) : [])) {
    console.log('Issue #' + i.number + ': ' + i.title + ' (' + i.state + ') by ' + i.user?.login);
  }

  const comments = await fetch('https://api.github.com/repos/piyumikajayasiri/open4cs/issues/comments?sort=updated&direction=desc').then(r => r.json());
  console.log('Recent issue comments:', Array.isArray(comments) ? comments.length : comments);
  if (Array.isArray(comments)) {
    for (const c of comments.slice(0, 10)) {
      console.log('Comment by ' + c.user?.login + ' on ' + c.issue_url + ': ' + c.body);
    }
  }

  const prComments = await fetch('https://api.github.com/repos/piyumikajayasiri/open4cs/pulls/comments?sort=updated&direction=desc').then(r => r.json());
  console.log('Recent PR review comments:', Array.isArray(prComments) ? prComments.length : prComments);
  if (Array.isArray(prComments)) {
    for (const c of prComments.slice(0, 10)) {
      console.log('PR Comment by ' + c.user?.login + ' on ' + c.pull_request_url + ': ' + c.body);
    }
  }
}
check().catch(console.error);
