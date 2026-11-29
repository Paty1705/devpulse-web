-- LA TARJETA SE MUEVE SOLA SEGÚN EL AVANCE
-- Se puede correr varias veces. Requiere area_personalizacion.sql y reportes.sql.
--
-- Al guardar un avance:
--   * En Backlog y menos de 100 %      -> En progreso (bloqueada para su responsable).
--   * En Backlog o En progreso y 100 % -> En pruebas si es de proyecto;
--                                         Completado si no tiene proyecto.
-- Las tareas en En pruebas, Listo o Completado no se mueven, y borrar un
-- avance tampoco regresa la tarjeta.

CREATE OR REPLACE FUNCTION public.sync_task_progress()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
DECLARE
  v_task_id uuid := COALESCE(NEW.task_id, OLD.task_id);
BEGIN
  UPDATE public.tasks
  SET progress = COALESCE((
    SELECT percent FROM public.task_progress
    WHERE task_id = v_task_id
    ORDER BY created_at DESC
    LIMIT 1
  ), 0)
  WHERE id = v_task_id;

  IF TG_OP = 'INSERT' THEN
    UPDATE public.tasks
    SET status = (CASE
          WHEN NEW.percent < 100 THEN 'in_progress'
          WHEN project_id IS NULL THEN 'completed'
          ELSE 'in_review'
        END)::public.task_status,
        is_locked = NEW.percent < 100,
        locked_by = CASE WHEN NEW.percent < 100 THEN COALESCE(assigned_to, NEW.user_id) END
    WHERE id = NEW.task_id
      AND (status = 'backlog' OR (status = 'in_progress' AND NEW.percent = 100));
  END IF;

  RETURN NULL;
END;
$function$;

-- Pone en su columna las tareas que ya tenían avance y se quedaron atrás.
-- completed_at toma la fecha del último avance, para que los reportes no
-- las cuenten como terminadas hoy.
UPDATE public.tasks t
SET status = (CASE
      WHEN t.progress < 100 THEN 'in_progress'
      WHEN t.project_id IS NULL THEN 'completed'
      ELSE 'in_review'
    END)::public.task_status,
    is_locked = t.progress < 100 AND t.assigned_to IS NOT NULL,
    locked_by = CASE WHEN t.progress < 100 THEN t.assigned_to END,
    completed_at = CASE WHEN t.progress = 100 AND t.project_id IS NULL
      THEN (SELECT max(p.created_at) FROM public.task_progress p WHERE p.task_id = t.id) END
WHERE (t.status = 'backlog' AND t.progress > 0)
   OR (t.status = 'in_progress' AND t.progress = 100);
