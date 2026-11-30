async function main() {
  console.log('Fetching all review comments by kaif77...');
  let page = 1;
  const kaifReviewComments = [];
  while (true) {
    const res = await fetch(`https://api.github.com/repos/piyumikajayasiri/open4cs/pulls/comments?per_page=100&page=${page}`);
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) break;
    for (const c of data) {
      if (c.user?.login === 'kaif77') {
        kaifReviewComments.push(c);
      }
    }
    if (data.length < 100) break;
    page++;
  }

  console.log('Fetching all issue comments by kaif77...');
  page = 1;
  const kaifIssueComments = [];
  while (true) {
    const res = await fetch(`https://api.github.com/repos/piyumikajayasiri/open4cs/issues/comments?per_page=100&page=${page}`);
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) break;
    for (const c of data) {
      if (c.user?.login === 'kaif77') {
        kaifIssueComments.push(c);
      }
    }
    if (data.length < 100) break;
    page++;
  }

  console.log(`Found ${kaifReviewComments.length} PR review comments by kaif77.`);
  console.log(`Found ${kaifIssueComments.length} Issue comments by kaif77.`);

  console.log('\n--- ALL ISSUE COMMENTS BY KAIF77 ---');
  for (const c of kaifIssueComments) {
    console.log(`[Issue/PR ${c.issue_url.split('/').pop()}] ${c.created_at}:`);
    console.log(c.body);
    console.log('-----------------------------------');
  }

  console.log('\n--- ALL PR REVIEW COMMENTS BY KAIF77 ---');
  for (const c of kaifReviewComments) {
    console.log(`[PR ${c.pull_request_url.split('/').pop()}] File: ${c.path} (line ${c.line || c.original_line}):`);
    console.log(c.body);
    console.log('-----------------------------------');
  }
}

main().catch(console.error);
