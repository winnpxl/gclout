# Archived selection action bar

Deferred UI concept for the data tables.

When rows are selected, show a fixed opaque action bar 100px above the viewport bottom. Derive its actions from the selected rows' shared properties. For users, the intended actions are `View details` plus `Suspend users` when all selected users are active, or `Reactivate users` when all are suspended. Mixed selections should expose only broadly applicable operations. Include the selected count and a clear-selection control.
