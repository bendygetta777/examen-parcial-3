export class CreateBrandDTO{
    private constructor(
        private name: string, 
        private descrition: string, 
    ){}

    public static create(obj: unknown){
        if(!obj){
            throw new Error('data cannot be empty');
        }

        if (typeof obj !=='object') {
            throw new Error('invalid data');
        }

        const {name, description} = obj as Record<string, unknown>;

        if (!name || typeof name !=='string' || !name.trim()) {
            throw new Error('name is required');
        }
        if (!description || typeof description !=='string' || !description.trim()) {
            throw new Error('name is required');
        }

        return new CreateBrandDTO(name, description)
    }

}