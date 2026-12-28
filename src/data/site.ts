export const repo = 'https://github.com/AeonCoreX-Lab/TorkEngine';
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const stats = [
  { value: '89', label: 'Modules in the registry' },
  { value: '85', label: 'Integrated with tests' },
  { value: '11', label: 'GPU compute passes' },
  { value: '7', label: 'Physics backends' },
  { value: '60 FPS', label: 'GPU phone test on Redmi 15C (mobile & balanced; 31 FPS all-on with FSR shader pass)' },
];

export const features = [
  {
    title: 'Rust ECS simulation core',
    body: 'Archetype/chunk storage, typed queries with parallel iteration, schedules, events and change detection — TorkEngine’s own implementation, measured at 100k entities in 0.30 ms/step serial.',
    tag: 'Simulation',
  },
  {
    title: 'Light core, optional Gems',
    body: 'Heavy native and GPU backends are compile-time flags: off means not built. Ordinary modules toggle at runtime in the editor. Exports ship only what a game enables — no giant download.',
    tag: 'Architecture',
  },
  {
    title: 'One renderer, custom passes',
    body: 'All rendering goes through Godot’s RenderingDevice — Mobile renderer on Android, Forward+ on desktop. TorkEngine adds a frame graph and 11 compute passes on top: Hi-Z occlusion, FFT ocean, screen-space GI, particles, foliage, FSR upscaling. The GPU phone-test scene holds 60 FPS on a Redmi 15C in the mobile and balanced scalability tiers (FSR shader pass off there) and 31 FPS on the all-on stress tier with the FSR shader pass on.',
    tag: 'Rendering',
  },
  {
    title: 'Physics your way',
    body: 'Jolt is the default. Rapier, Avian, Bullet, ReactPhysics3D, Newton and source-built PhysX are optional backends behind feature flags — plus own XPBD/PBF solvers, vehicle and tire simulation, and tactical destruction.',
    tag: 'Physics',
  },
  {
    title: 'Living worlds',
    body: 'World streaming and LOD rings, ORCA crowd navigation, dynamic navmesh tiles, perception and EQS, ecosystem and ecology simulation, procedural city traffic, and genre modules from parkour to base automation.',
    tag: 'World',
  },
  {
    title: 'Netcode with encryption',
    body: 'Reliable/unreliable UDP with fragmentation and congestion control, Noise IK encrypted transport, an end-to-end-encrypted relay, rollback netcode, 128-tick competitive support and replay/observer tools. An opt-in post-quantum hybrid handshake (X25519 + ML-KEM-768, HKDF-SHA-384) is available behind a feature flag; gameplay packets stay on fast ChaCha20-Poly1305.',
    tag: 'Networking',
  },
  {
    title: 'Scripting for every style',
    body: 'daslang is enabled by default with GDScript alongside. C# comes through the .NET build; Quirrel and sandboxed Lua are optional hosts; a deterministic bytecode VM powers safe game mods.',
    tag: 'Scripting',
  },
  {
    title: 'Editor tooling built in',
    body: 'Module panel with two-tier ticks, ECS inspector, PCG graph dock, sequencer timeline, in-editor modeling with SDF booleans, scene diff and asset locks, profiler and debug overlay. The Tork theme (dark navy, orange accent) is the editor default on desktop and Android, and the plugin docks are embedded in the editor binary — a project installs and enables them automatically on first open, no manual addon copy.',
    tag: 'Editor',
  },
  {
    title: 'Vertical slices, wired end to end',
    body: 'Three deterministic vertical-slice harnesses wire the genre modules together: drive-and-destroy (vehicle, deformable tracks, fracture), a living crowd (ORCA agents, dynamic navmesh replanning, 10,000-agent stress measured), and tactical netcode (128-tick clock, lag-compensation rewind, anti-wallhack culling). They are headless logic-wiring proofs, labelled as such — not playable scenes.',
    tag: 'Proof',
  },
  {
    title: 'Post-quantum hybrid, opt-in',
    body: 'Hybrid cryptography for the harvest-now-decrypt-later threat: X25519 + ML-KEM-768 (FIPS 203) netcode handshake, ML-KEM key wrapping for the encrypted VFS with a crypto-suite registry, and an additive ML-DSA-65 (FIPS 204) signature leg in the Tork Store beside mandatory Ed25519. Classical paths stay the default; the PQC crates are pre-1.0 and unaudited, so hybrid and opt-in is the honest setting.',
    tag: 'Security',
  },
  {
    title: 'Licence discipline',
    body: 'Every third-party component is licence-verified from source before integration and recorded in a public audit. Restricted components are never defaults and their binaries are never shipped.',
    tag: 'Open source',
  },
];

export const categories = [
  { name: 'Core runtime & data', modules: 14, integrated: 14, examples: 'Module Hub (manifest/resolver/lockfile/cache), FFI batch bridge, task scheduler, zstd/LZ4, FlatBuffers, Assimp import, mimalloc (opt-in), encrypted VFS, profiler' },
  { name: 'Rendering & GPU', modules: 16, integrated: 15, examples: 'GPU frame graph, Hi-Z occlusion, SSGI, radiance cascades, FSR 3.1, Basis/KTX2, PSO cache, NPR shading, GPU particles' },
  { name: 'World, terrain & procedural', modules: 10, integrated: 9, examples: 'PCG graph, FFT ocean, Terrain3D addon, procedural city/traffic, mega-city streaming, foliage and fire' },
  { name: 'Physics, fluids & destruction', modules: 11, integrated: 11, examples: 'XPBD/PBF solvers, SPH fluid, fracture, vehicle & tire, structural integrity, active ragdoll, cloth/hair' },
  { name: 'Character, animation & traversal', modules: 9, integrated: 9, examples: 'ozz-animation, motion matching, IK retargeting, quadruped locomotion, parkour/grapple, camera rig' },
  { name: 'AI, crowd & living world', modules: 10, integrated: 9, examples: 'ORCA crowd, tile navmesh, perception/EQS, living ecosystem, social memory, witness/wanted AI, base automation' },
  { name: 'Networking & competitive', modules: 4, integrated: 4, examples: 'Encrypted UDP transport, rollback netcode, 128-tick competitive netcode, replay/observer' },
  { name: 'Audio, narrative & music', modules: 6, integrated: 5, examples: 'Steam Audio spatial, own synth, interactive music, Ink runtime, Yarn Spinner addon' },
  { name: 'Editor & production tools', modules: 6, integrated: 6, examples: 'Editor plugin, in-editor modeling, sequencer, input/haptics, localization/accessibility, scene diff' },
  { name: 'Scripting', modules: 3, integrated: 3, examples: 'daslang (default enabled), Quirrel and Lua hosts (optional)' },
];

export const limits = [
  'Pre-release: v0.1.0 is the first public pre-release (main is now 0.1.1-dev). It is not a stable 1.0 release, and there is no claim of parity with established commercial engines. The heavy-backend prebuilt pack is Linux x64 only for now, and the macOS build is unsigned / not notarized.',
  'GPU compute passes are real-device verified: the GPU phone-test scene holds 60 FPS on a Redmi 15C in the mobile and balanced tiers (Mobile renderer; FSR shader pass off there, post-effect sharpening instead) and 31 FPS on the all-on stress tier with the FSR shader pass on. That is one test scene on one budget phone, not a guarantee for every game. FSR 3.1 SDK temporal dispatch is proven in-engine on Mesa lavapipe (CPU Vulkan); SDK dispatch on a real GPU is still queued — the phone result exercises the shader upscale pass only on the all-on tier.',
  'Many genre and world modules are tested CPU logic layers with GPU, editor or net wiring still queued, noted per module in the registry. Three vertical-slice harnesses now wire vehicle/fracture/deform, crowd/navmesh and 128-tick netcode together deterministically, but they are headless logic proofs, not playable Godot scenes.',
  'Exports are verified as CI artifacts; the playable-slice and GPU phone-test APKs have been playtested on a real Android phone. Branded Linux, Windows x86_64, macOS arm64, Linux arm64, Windows arm64 and official Android editor builds are CI-proven with branding checks and headless smoke; a full human editor session on Windows/macOS and Googlebook hardware are still unverified. TorkForge is CI-built with its first on-device boot test pending.',
  'FleX and XeSS are never defaults. PhysX is optional and source-built only; NVIDIA prebuilt binaries are never shipped.',
  'The encrypted VFS cryptography is unaudited — not production-grade security yet. Key generation, XOR-split obfuscated shares and build-time embedding exist, but splitting is obfuscation, not secrecy. Crash dumps use TorkEngine’s own TORKDMP1 container (not Microsoft MDMP) and capture panics, not native crashes. Post-quantum support is hybrid and opt-in: the ML-KEM/ML-DSA crates are pre-1.0 and unaudited, and official store entries have not yet been re-signed with the ML-DSA leg.',
];
