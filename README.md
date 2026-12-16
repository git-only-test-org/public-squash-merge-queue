# Merge queue test repository

A Storybook used to test how Chromatic handles GitHub merge queue builds, for
[chromaui/chromatic#12791](https://github.com/chromaui/chromatic/pull/12791). This is the public copy of a private test repository, for checking merge queues on public repositories. It uses the squash merge method.

- `.github/workflows/chromatic.yml` runs Chromatic on pushes and on `merge_group`, against the
  Chromatic environment in the `CHROMATIC_INDEX_URL` secret, with the project token in
  `CHROMATIC_PROJECT_TOKEN`.
- `.github/workflows/ci.yml` runs the required `check` job. On `merge_group` it waits
  `MERGE_QUEUE_HOLD_MINUTES` (a repository variable) so several pull requests can be queued at
  once. The run reads the variable when it starts, so lower it before queueing to merge sooner.
  Cancelling the run fails the check, which removes the pull request from the queue.

The Chromatic CLI needs at least two commits, so this repository starts with a setup pull request.
