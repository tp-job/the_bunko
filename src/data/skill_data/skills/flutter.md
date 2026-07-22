---
name: flutter
description: Flutter and Dart application patterns — widget composition, state management, async handling, and list performance. Use when building Flutter screens, choosing a state solution, fixing jank or rebuild storms, or reviewing Dart code.
---

# Flutter

## Widget composition

- Build with `StatelessWidget` classes, not helper methods that return widgets.
  A class gets its own element and can skip rebuilds; a method cannot.
- Keep `build` cheap and free of side effects — no I/O, no allocation of
  controllers, no `setState`.
- Mark everything `const` that can be. `const` widgets are canonicalized and
  never rebuilt.
- Push state down: wrap the smallest subtree that actually changes.

```dart
// BAD — the whole screen rebuilds on every tick
Widget build(BuildContext context) => Column(children: [
  ExpensiveHeader(), Text('$counter'),
]);

// BETTER — only the counter subtree listens
Widget build(BuildContext context) => Column(children: const [
  ExpensiveHeader(), _CounterText(),
]);
```

## State management

Pick one approach per project and hold the line.

- Ephemeral, single-widget state → `StatefulWidget`.
- Shared app state → one of Riverpod, Bloc, or Provider. Riverpod is the safest
  default for new work: compile-time safe, testable, no `BuildContext` needed.
- Never store business logic in widgets. A view model or notifier owns it, and
  can be unit-tested without a widget tree.
- Dispose every controller, `StreamSubscription`, `AnimationController`, and
  `TextEditingController` in `dispose()`.

## Async

- Use `FutureBuilder`/`StreamBuilder` only for leaf widgets; for anything shared,
  hold the value in a notifier so it survives rebuilds.
- Never create the future inside `build` — it re-fires on every rebuild. Create
  it in `initState` or a provider.
- Always handle all three states: loading, error, and data. A silent spinner that
  never resolves is the most common Flutter bug.
- Guard `context` use after an `await` with `if (!mounted) return;`.

## Lists and scrolling

- `ListView.builder` / `GridView.builder` for anything unbounded — the default
  `ListView(children: [...])` builds every child immediately.
- Give items stable `ValueKey`s so reordering does not rebuild the world.
- Use `itemExtent` or `prototypeItem` when rows are uniform; it removes layout
  cost per frame.
- Cache images with `cached_network_image` and give them explicit dimensions.

## Performance checks

- Profile in `--profile` mode on a real device. Debug builds are meaningless.
- `flutter run --profile` then check the DevTools Performance overlay for frames
  over 16 ms.
- Turn on "Track Widget Rebuilds" to find the widget that rebuilds too often.
- `RepaintBoundary` around expensive, independently-animating subtrees.

## Project layout

```
lib/
  features/<feature>/    # screens, widgets, view models for one feature
  core/                  # theming, routing, shared services
  data/                  # models, repositories, API clients
```

Features do not import each other; shared code moves to `core/` or `data/`.

## Review checklist

- [ ] `const` used everywhere it compiles
- [ ] Every controller disposed
- [ ] No future created inside `build`
- [ ] `mounted` checked after every `await` that touches `context`
- [ ] Error states rendered, not just loading and success
