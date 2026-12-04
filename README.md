# Lab test 2

This app uses the [OpenSubsonic API](https://opensubsonic.github.io/) to communicate with a Navidrome music server [demo](https://demo.navidrome.org) instance.

You can use this app to search some albums and see some of their data. It is hosted at https://clever-panda-60d9da.netlify.app/.

<img src='./demo.png'></img>

## Setup

This project uses [mise](https://mise.jdx.dev/) to manage environment varaibles and tooling.

To install pnpm with mise (once you have mise installed) just run the following command:

```
mise install
```

Then create a `mise.local.toml` with the API key, as defined in `mise.toml`:
```toml
[env]
VITE_API_KEY = "your_key_here"
```

If you don't want to use mise, you can just install [pnpm](https://pnpm.io/) yourself, and create a `.env` with the same variable as you would in the `mise.local.toml`:

```
VITE_API_KEY=your_key_here
```

Once you have all of that, `pnpm run dev` to start developing in hot reaload mode.