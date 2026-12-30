import {
  enrichTweet,
  Tweet as LiveTweet,
  TweetBody,
  TweetContainer,
  TweetHeader,
  TweetInfo,
  TweetInReplyTo,
  TweetMedia,
  TweetProps,
} from 'react-tweet'
import type { Tweet as TweetData } from 'react-tweet/api'
import tweets, { SavedTweet } from '@/data/tweets'

// Only the fields that the components below read
const toTweetData = ({ id, lang, createdAt, text, replyTo, author, photos }: SavedTweet) =>
  ({
    id_str: id,
    lang,
    created_at: createdAt,
    text,
    display_text_range: [0, Array.from(text).length],
    in_reply_to_screen_name: replyTo?.screenName,
    in_reply_to_status_id_str: replyTo?.id,
    user: {
      name: author.name,
      screen_name: author.screenName,
      profile_image_url_https: author.avatar,
      profile_image_shape: 'Circle',
      is_blue_verified: author.verified,
    },
    mediaDetails: photos.map(({ url, width, height, alt }) => ({
      type: 'photo',
      media_url_https: url,
      ext_alt_text: alt,
      original_info: { width, height },
    })),
  }) as unknown as TweetData

// Like and reply counts are left out, because a saved copy would show outdated numbers
const StaticTweet = ({ saved }: { saved: SavedTweet }) => {
  const tweet = enrichTweet(toTweetData(saved))

  return (
    <TweetContainer>
      <TweetHeader tweet={tweet} />
      {saved.replyTo && <TweetInReplyTo tweet={tweet} />}
      <TweetBody tweet={tweet} />
      {saved.photos.length > 0 && <TweetMedia tweet={tweet} />}
      <TweetInfo tweet={tweet} />
    </TweetContainer>
  )
}

const EmbeddedTweet = (props: TweetProps) => {
  const saved = tweets.find(({ id }) => id === props.id)

  return (
    <div className="not-prose system">
      {saved ? <StaticTweet saved={saved} /> : <LiveTweet {...props} />}
    </div>
  )
}

export default EmbeddedTweet
