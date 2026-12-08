package backend.kabilan.Learning.Repository;


import backend.kabilan.Learning.models.Todo;
import backend.kabilan.Learning.models.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TodoRepository extends JpaRepository<Todo, Long> {

}
