const fs = require('fs');

async function main() {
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

  let out = `Total Review Comments: ${kaifReviewComments.length}\nTotal Issue Comments: ${kaifIssueComments.length}\n\n`;

  out += '=================== ISSUE COMMENTS ===================\n';
  for (const c of kaifIssueComments) {
    out += `[PR/Issue ${c.issue_url.split('/').pop()}] Date: ${c.created_at}\nURL: ${c.html_url}\nComment:\n${c.body}\n\n----------------------------------------------------\n`;
  }

  out += '\n=================== PR REVIEW COMMENTS ===================\n';
  for (const c of kaifReviewComments) {
    out += `[PR ${c.pull_request_url.split('/').pop()}] Date: ${c.created_at}\nFile: ${c.path} (line ${c.line || c.original_line})\nURL: ${c.html_url}\nComment:\n${c.body}\n\n----------------------------------------------------\n`;
  }

  fs.writeFileSync('scripts/kaif-all-comments.txt', out);
  console.log('Written to scripts/kaif-all-comments.txt');
}

main().catch(console.error);
