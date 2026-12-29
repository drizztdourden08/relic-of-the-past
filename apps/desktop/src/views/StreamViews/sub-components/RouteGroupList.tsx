/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Stack } from '@drizztdourden08/tessera/primitives';
import { routeById } from '@rotp/stream-views';
import { StreamRouteRow } from '@app/compounds/StreamRouteRow';
import { routeViewOf } from '../behavior/route-view-of';
import type { RouteGroupListProps } from '../StreamViews.type';

const RouteGroupList = ({ group, model }: RouteGroupListProps) => {
  const t = useT();
  const { settings, status, phase, selected, select, changeRoute } = model;
  const soundKept = settings.sound === 'computer';

  return (
    <Stack gap="2xs">
      {group.routes.map((id) => {
        const locked = soundKept && (routeById(id)?.sound ?? false);
        const on = settings.routes[id].on && !locked;
        const view = routeViewOf(phase, on, status.routes[id]);
        const name = t(`stream-views:route.${id}`);
        return (
          <StreamRouteRow
            key={id}
            name={name}
            path={routeById(id)?.path ?? ''}
            state={view.state}
            stateLabel={t(`stream-views:state.${view.state}`, { count: view.watchers })}
            switchLabel={t('stream-views:route.switch', { name })}
            on={on}
            locked={locked}
            selected={selected?.id === id}
            onSelect={() => select(id)}
            onToggle={(next) => changeRoute(id, { on: next })}
          />
        );
      })}
    </Stack>
  );
};

export { RouteGroupList };
