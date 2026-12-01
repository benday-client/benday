// Grant only the record actions and authenticated endpoints Benday implements.
// Public reads need no grant; preferences are read-only and media is not uploaded.
export const OAUTH_SCOPE = [
  'atproto',
  'repo:app.bsky.feed.post?action=create&action=delete',
  'repo:app.bsky.feed.like?action=create&action=delete',
  'repo:app.bsky.feed.repost?action=create&action=delete',
  'repo:app.bsky.graph.follow?action=create&action=delete',
  'repo:app.bsky.graph.block?action=create&action=delete',
  'rpc:app.bsky.actor.getPreferences?aud=did:web:api.bsky.app%23bsky_appview',
  'rpc:app.bsky.actor.getProfile?aud=did:web:api.bsky.app%23bsky_appview',
  'rpc:app.bsky.actor.getProfiles?aud=did:web:api.bsky.app%23bsky_appview',
  'rpc:app.bsky.feed.getFeed?aud=did:web:api.bsky.app%23bsky_appview',
  'rpc:app.bsky.feed.getFeedGenerators?aud=did:web:api.bsky.app%23bsky_appview',
  'rpc:app.bsky.feed.getPosts?aud=did:web:api.bsky.app%23bsky_appview',
  'rpc:app.bsky.graph.muteActor?aud=did:web:api.bsky.app%23bsky_appview',
  'rpc:app.bsky.graph.unmuteActor?aud=did:web:api.bsky.app%23bsky_appview',
  'rpc:app.bsky.notification.listNotifications?aud=did:web:api.bsky.app%23bsky_appview',
  'rpc:app.bsky.notification.updateSeen?aud=did:web:api.bsky.app%23bsky_appview',
  // The selected feed supplies its generator DID, so only this method needs any audience.
  'rpc:app.bsky.feed.sendInteractions?aud=*',
].join(' ')

// Tokens are bound to the client identity. Both client types use one callback
// rather than deriving it from the route open at sign-in or restore.
export const OAUTH_REDIRECT_PATH = '/feed'

export function createOAuthClientMetadata(publicOrigin: string) {
  const url = new URL(publicOrigin)
  if (
    url.protocol !== 'https:' ||
    // the client id is the bare origin and every token is bound to it, so an
    // explicit port would silently become part of the deployment identity
    url.port !== '' ||
    url.pathname !== '/' ||
    url.search !== '' ||
    url.hash !== '' ||
    url.username !== '' ||
    url.password !== ''
  ) {
    throw new Error(
      'BENDAY_PUBLIC_ORIGIN must be an https origin with no port, path or credentials',
    )
  }

  const origin = url.origin
  return {
    client_id: `${origin}/oauth-client-metadata.json`,
    client_name: 'benday',
    client_uri: origin,
    redirect_uris: [`${origin}${OAUTH_REDIRECT_PATH}`],
    grant_types: ['authorization_code', 'refresh_token'],
    response_types: ['code'],
    scope: OAUTH_SCOPE,
    token_endpoint_auth_method: 'none',
    application_type: 'web',
    dpop_bound_access_tokens: true,
  }
}
