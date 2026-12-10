# Kode - The Right Way

![Kode Logo](./screenshots/kode-home.png)

Kode is an open-source code compiler that supports over 15 programming languages, features multiple themes, allows code copying and downloading in various file formats, provides instant compilation, and offers an easy-to-use UI interface.

Try it live at [Kode](https://kode.amanchand.com.np)

## Features

- **Multi-Language Support**: Compile code in over 15 different programming languages.
- **Theme Selection**: Customize the editor with your preferred theme.
- **Instant Compilation**: Get quick feedback on your code with instant compilation.
- **Copy Code**: Copy your code to the clipboard with a single click.
- **Code Export**: Easily copy and download your code in respective file formats.

![Kode Compiler](./screenshots/kode-compiler.png)

## Usage

1. Visit [Kode](https://kode.amanchand.com.np) to access the online code compiler.
2. Choose your preferred programming language from the dropdown.
3. Write or paste your code into the editor.
4. Customize the theme if desired.
5. Click the run button to see the output instantly.
6. You can copy the code or download it in its respective file format.

## Installation

To set up the development environment, you'll need [Bun](https://bun.sh) installed.

1. Clone the repository:

   ```bash
   git clone https://github.com/Aman-in-GitHub/Kode-UniversalCodeCompiler.git
   cd kode
   ```

2. Install all the dependencies

   ```bash
   bun install
   ```

3. Add your [JDoodle](https://www.jdoodle.com/compiler-api) API keys to `.dev.vars`

   ```bash
   cp .dev.vars.example .dev.vars
   ```

4. Start your development server

   ```bash
   bun run dev
   ```

## Deployment

Kode runs on [Cloudflare Workers](https://developers.cloudflare.com/workers/). The Worker in `worker/` serves the site and runs code through JDoodle at `/api/execute`, so the API keys never reach the browser. It deploys with the [`cf` CLI](https://github.com/cloudflare/cf), configured in `cloudflare.config.ts`.

With your JDoodle keys in `.dev.vars`, build and deploy. The keys are uploaded as Worker secrets with each deploy.

```bash
bun run deploy
```

## Contributing

I welcome contributions to Kode from the open-source community.
If you'd like to contribute, please follow these steps:

1. Fork the repository.
2. Create a new branch for your feature or bug fix.
3. Make your changes and commit them.
4. Push your changes to your fork.
5. Create a pull request to the main Kode repository.

## License

Kode is licensed under the [MIT License](LICENSE)

## Contact

If you have any questions or feedback, you can reach out to me at [amanchandinc@gmail](mailto:amanchandinc@gmail.com)
